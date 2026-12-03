import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import { baseUrl } from './baseUrl';

let refreshPromise: Promise<string> | null = null;
let accessToken: string | null = null;

export function setAccessToken(token: string | null): void {
    accessToken = token;
}

export function getAccessToken(): string | undefined {
    return accessToken ?? undefined;
}

export async function refreshAccessToken(): Promise<string> {
    if (!refreshPromise) {
        const refresh = async () => {
            const response = await fetch('/api/auth/refresh', { method: 'POST', credentials: 'same-origin' });
            const payload = (await response.json().catch(() => ({}))) as { access_token?: string; message?: string };
            if (!response.ok || !payload.access_token) throw new Error(payload.message || 'Session expired.');
            setAccessToken(payload.access_token);
            return payload.access_token;
        };
        const refreshAcrossTabs = () =>
            typeof navigator !== 'undefined' && navigator.locks
                ? navigator.locks.request('family-tree-auth-refresh', refresh)
                : refresh();

        refreshPromise = refreshAcrossTabs().finally(() => {
            refreshPromise = null;
        });
    }
    return refreshPromise;
}

type RetriableRequestConfig = InternalAxiosRequestConfig & { _authRetried?: boolean };

const api = axios.create({
    baseURL: baseUrl,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const token = getAccessToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    },
);

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config as RetriableRequestConfig | undefined;
        if (error.response?.status === 401 && originalRequest?._authRetried) {
            setAccessToken(null);
            window.dispatchEvent(new CustomEvent('auth:logout'));
        } else if (error.response?.status === 401 && originalRequest) {
            originalRequest._authRetried = true;
            try {
                const token = await refreshAccessToken();
                originalRequest.headers.set('Authorization', `Bearer ${token}`);
                return api(originalRequest);
            } catch {
                setAccessToken(null);
                // Dispatch custom event để AuthProvider bắt và redirect
                window.dispatchEvent(new CustomEvent('auth:logout'));
            }
        }
        return Promise.reject(error);
    },
);

export default api;
