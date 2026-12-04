'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import authService, { User } from '../services/authService';
import { useRouter, usePathname } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (username: string, password: string) => Promise<void>;
    loginGuest: (code: string) => Promise<void>;
    logout: () => Promise<void>;
    isAdmin: boolean;
    isGuest: boolean;
    isEditor: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();
    const queryClient = useQueryClient();
    const handlingExpiredSession = useRef(false);

    useEffect(() => {
        let isMounted = true;
        void authService.restoreSession().then(({ user: currentUser, sessionExpired }) => {
            if (!isMounted) return;
            setUser(currentUser);
            setLoading(false);
            if (sessionExpired) {
                window.setTimeout(() => window.dispatchEvent(new CustomEvent('auth:expired')), 0);
            }
        });
        return () => {
            isMounted = false;
        };
    }, []);

    // Handle expiry only after the refresh token is missing, expired, revoked, or replayed.
    useEffect(() => {
        const handleAuthExpired = () => {
            if (handlingExpiredSession.current) return;
            handlingExpiredSession.current = true;
            void authService.logout();
            setUser(null);
            queryClient.clear();
            toast.info('Phiên đăng nhập đã hết hạn. Đã chuyển về trang công khai.');
            if (pathname !== '/') router.replace('/');
        };

        window.addEventListener('auth:expired', handleAuthExpired);
        return () => window.removeEventListener('auth:expired', handleAuthExpired);
    }, [pathname, router, queryClient]);

    // Removed automatic redirect to login
    // useEffect(() => {
    //     if (!loading) {
    //         const publicPaths = ['/login', '/guest-login'];
    //         if (!user && !publicPaths.includes(pathname)) {
    //             router.push('/login');
    //         }
    //     }
    // }, [user, loading, pathname, router]);

    const login = async (username: string, password: string) => {
        await authService.login(username, password);
        handlingExpiredSession.current = false;
        setUser(authService.getCurrentUser());
        // Auth vừa đổi: bỏ cache React Query (đang giữ dữ liệu tĩnh của khách)
        // để các query refetch lại với token → hiển thị dữ liệu thật.
        queryClient.clear();
        router.push('/');
    };

    const loginGuest = async (code: string) => {
        await authService.loginGuest(code);
        handlingExpiredSession.current = false;
        setUser(authService.getCurrentUser());
        queryClient.clear();
        router.push('/');
    };

    const logout = async () => {
        await authService.logout();
        setUser(null);
        router.push('/login');
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                loginGuest,
                logout,
                isAdmin: user?.role === 'admin',
                isGuest: user?.role === 'guest',
                isEditor: user?.role === 'editor',
            }}
        >
            {loading ? (
                <div
                    className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground"
                    role="status"
                    aria-live="polite"
                >
                    <span className="mr-3 size-4 animate-spin rounded-full border-2 border-primary border-r-transparent" />
                    Đang khôi phục phiên đăng nhập…
                </div>
            ) : (
                children
            )}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
