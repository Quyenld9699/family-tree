import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import { baseUrl } from './baseUrl';

let refreshPromise: Promise<SessionRefreshPayload> | null = null;
let sessionActive = false;

export interface SessionUser {
    userId: string;
    username: string;
    role: 'admin' | 'user' | 'guest' | 'editor';
}

interface SessionRefreshPayload {
    user: SessionUser;
    message?: string;
}

export class AuthSessionExpiredError extends Error {
    constructor(message = 'Phiên đăng nhập đã hết hạn.') {
        super(message);
        this.name = 'AuthSessionExpiredError';
    }
}

export function setSessionActive(active: boolean): void {
    sessionActive = active;
}

export async function refreshAccessToken(): Promise<SessionRefreshPayload> {
    if (!refreshPromise) {
        const refresh = async () => {
            const response = await fetch('/api/auth/refresh', { method: 'POST', credentials: 'same-origin' });
            const payload = (await response.json().catch(() => ({}))) as SessionRefreshPayload;
            if (response.status === 401) {
                const message = payload.message || 'Phiên đăng nhập đã hết hạn.';
                if (message === 'Refresh session is missing.' && !sessionActive) {
                    throw new Error(message);
                }
                throw new AuthSessionExpiredError(message);
            }
            if (!response.ok || !payload.user) throw new Error(payload.message || 'Session refresh failed.');
            sessionActive = true;
            return payload;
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
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config as RetriableRequestConfig | undefined;
        if (error.response?.status === 401 && originalRequest?._authRetried) {
            sessionActive = false;
            window.dispatchEvent(new CustomEvent('auth:expired'));
        } else if (error.response?.status === 401 && originalRequest) {
            originalRequest._authRetried = true;
            try {
                await refreshAccessToken();
                return api(originalRequest);
            } catch (refreshError) {
                if (refreshError instanceof AuthSessionExpiredError) {
                    sessionActive = false;
                    window.dispatchEvent(new CustomEvent('auth:expired'));
                }
            }
        }
        return Promise.reject(error);
    },
);

export default api;
