import api, { AuthSessionExpiredError, refreshAccessToken, setSessionActive, type SessionUser } from './api';

export type User = SessionUser;

export interface LoginResponse {
    user: User;
}

interface AuthActionResponse {
    user?: User;
    success?: boolean;
    message?: string | string[];
}

async function postAuthAction<T extends AuthActionResponse>(action: string, body: Record<string, string> = {}): Promise<T> {
    const response = await fetch(`/api/auth/${action}`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    const payload = (await response.json().catch(() => ({}))) as T;
    if (!response.ok) {
        const message = Array.isArray(payload.message) ? payload.message.join(', ') : payload.message;
        throw new Error(message || `Authentication failed (${response.status}).`);
    }
    return payload;
}

class AuthService {
    private currentUser: User | null = null;

    async login(username: string, password: string): Promise<LoginResponse> {
        const response = await postAuthAction<LoginResponse>('login', { username, password });
        this.currentUser = response.user;
        setSessionActive(true);
        return response;
    }

    async loginGuest(code: string): Promise<LoginResponse> {
        const response = await postAuthAction<LoginResponse>('login-guest', { code });
        this.currentUser = response.user;
        setSessionActive(true);
        return response;
    }

    async logout() {
        this.currentUser = null;
        setSessionActive(false);
        await postAuthAction<{ success: boolean }>('logout').catch(() => undefined);
    }

    async restoreSession(): Promise<{ user: User | null; sessionExpired: boolean }> {
        try {
            const session = await refreshAccessToken();
            this.currentUser = session.user;
            setSessionActive(true);
            return { user: this.currentUser, sessionExpired: false };
        } catch (error) {
            this.currentUser = null;
            setSessionActive(false);
            return { user: null, sessionExpired: error instanceof AuthSessionExpiredError };
        }
    }

    getCurrentUser(): User | null {
        return this.currentUser;
    }

    isAuthenticated(): boolean {
        return this.currentUser !== null;
    }

    isAdmin(): boolean {
        return this.currentUser?.role === 'admin';
    }

    isGuest(): boolean {
        return this.currentUser?.role === 'guest';
    }

    isEditor(): boolean {
        return this.currentUser?.role === 'editor';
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

const authService = new AuthService();
export default authService;
