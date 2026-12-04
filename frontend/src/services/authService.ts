import api, { AuthSessionExpiredError, getAccessToken, refreshAccessToken, setAccessToken } from './api';
import { jwtDecode } from 'jwt-decode';

export interface User {
    userId: string;
    username: string;
    role: 'admin' | 'user' | 'guest' | 'editor';
}

export interface LoginResponse {
    access_token: string;
    user?: any;
    role: string;
}

async function postAuthAction<T>(action: string, body: Record<string, string>): Promise<T> {
    const response = await fetch(`/api/auth/${action}`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    const payload = (await response.json().catch(() => ({}))) as T & { message?: string | string[] };
    if (!response.ok) {
        const message = Array.isArray(payload.message) ? payload.message.join(', ') : payload.message;
        throw new Error(message || `Authentication failed (${response.status}).`);
    }
    return payload;
}

class AuthService {
    async login(username: string, password: string): Promise<LoginResponse> {
        const response = await postAuthAction<LoginResponse>('login', { username, password });
        if (response.access_token) {
            setAccessToken(response.access_token);
        }
        return response;
    }

    async loginGuest(code: string): Promise<LoginResponse> {
        const response = await postAuthAction<LoginResponse>('login-guest', { code });
        if (response.access_token) {
            setAccessToken(response.access_token);
        }
        return response;
    }

    async logout() {
        setAccessToken(null);
        await postAuthAction<{ success: boolean }>('logout', {}).catch(() => undefined);
    }

    async restoreSession(): Promise<{ user: User | null; sessionExpired: boolean }> {
        try {
            await refreshAccessToken();
            return { user: this.getCurrentUser(), sessionExpired: false };
        } catch (error) {
            setAccessToken(null);
            return { user: null, sessionExpired: error instanceof AuthSessionExpiredError };
        }
    }

    getCurrentUser(): User | null {
        const token = getAccessToken();
        if (token) {
            try {
                const decoded = jwtDecode<User & { exp?: number; sub?: string }>(token);
                if (!decoded.exp || decoded.exp * 1000 <= Date.now()) return null;
                return { ...decoded, userId: decoded.userId || decoded.sub || '' };
            } catch (error) {
                return null;
            }
        }
        return null;
    }

    getToken(): string | undefined {
        return getAccessToken();
    }

    isAuthenticated(): boolean {
        return !!this.getToken();
    }

    isAdmin(): boolean {
        const user = this.getCurrentUser();
        return user?.role === 'admin';
    }

    isGuest(): boolean {
        const user = this.getCurrentUser();
        return user?.role === 'guest';
    }

    isEditor(): boolean {
        const user = this.getCurrentUser();
        return user?.role === 'editor';
    }

    // Admin only methods
    async generateGuestCode(duration: number, note: string, role: string = 'view') {
        return api.post('/auth/guest-code', { duration, note, role });
    }

    async listGuestCodes() {
        return api.get('/auth/guest-code');
    }

    async revokeGuestCode(id: string) {
        return api.delete(`/auth/guest-code/${id}`);
    }

    async deleteRevokedGuestCode(id: string) {
        return api.delete(`/auth/guest-code/${id}/permanent`);
    }
}

export default new AuthService();
