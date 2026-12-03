'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import authService, { User } from '../services/authService';
import { useRouter, usePathname } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';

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

    useEffect(() => {
        let isMounted = true;
        void authService.restoreSession().then((currentUser) => {
            if (!isMounted) return;
            setUser(currentUser);
            setLoading(false);
        });
        return () => {
            isMounted = false;
        };
    }, []);

    // Listen for 401-triggered logout from axios interceptor
    useEffect(() => {
        const handleAuthLogout = () => {
            // Chỉ logout nếu không đang ở trang login (tránh redirect loop)
            if (pathname !== '/login' && pathname !== '/guest-login') {
                void authService.logout();
                setUser(null);
                queryClient.clear();
                router.push('/login');
            }
        };

        window.addEventListener('auth:logout', handleAuthLogout);
        return () => window.removeEventListener('auth:logout', handleAuthLogout);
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
        setUser(authService.getCurrentUser());
        // Auth vừa đổi: bỏ cache React Query (đang giữ dữ liệu tĩnh của khách)
        // để các query refetch lại với token → hiển thị dữ liệu thật.
        queryClient.clear();
        router.push('/');
    };

    const loginGuest = async (code: string) => {
        await authService.loginGuest(code);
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
            {children}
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
