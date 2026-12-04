import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import { baseUrl } from './baseUrl';

let refreshPromise: Promise<string> | null = null;
let accessToken: string | null = null;

export class AuthSessionExpiredError extends Error {
    constructor(message = 'Phiên đăng nhập đã hết hạn.') {
        super(message);
        this.name = 'AuthSessionExpiredError';
    }
}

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
            const hadAccessToken = accessToken !== null;
            if (response.status === 401 && (payload.message !== 'Refresh session is missing.' || hadAccessToken)) {
                throw new AuthSessionExpiredError(payload.message);
            }
            if (!response.ok || !payload.access_token) throw new Error(payload.message || 'Session refresh failed.');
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
            window.dispatchEvent(new CustomEvent('auth:expired'));
        } else if (error.response?.status === 401 && originalRequest) {
            originalRequest._authRetried = true;
            try {
                const token = await refreshAccessToken();
                originalRequest.headers.set('Authorization', `Bearer ${token}`);
                return api(originalRequest);
            } catch (refreshError) {
                if (refreshError instanceof AuthSessionExpiredError) {
                    setAccessToken(null);
                    window.dispatchEvent(new CustomEvent('auth:expired'));
                }
            }
        }
        return Promise.reject(error);
    },
);

export default api;
