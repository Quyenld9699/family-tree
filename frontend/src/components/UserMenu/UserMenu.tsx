'use client';

import React, { useState, useRef, useEffect } from 'react';
import { User } from '../../services/authService';
import { Button } from 'src/components/ui/button';

interface UserMenuProps {
    user: User;
    onLogout: () => void;
}

export default function UserMenu({ user, onLogout }: UserMenuProps) {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={menuRef}>
            <Button
                onClick={() => setIsOpen(!isOpen)}
                variant="outline"
                size="icon-lg"
                title="Menu người dùng"
                aria-label="Menu người dùng"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
            </Button>

            {isOpen && (
                <div
                    className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-popover py-2 text-popover-foreground shadow-lg"
                >
                    <div className="border-b border-border bg-muted px-4 py-3">
                        <p className="mb-0.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Xin chào
                        </p>
                        <p className="truncate text-[15px] font-semibold text-foreground">
                            {user.role === 'admin' ? 'Admin' : user.role === 'editor' ? 'Người chỉnh sửa' : 'Gia đình'}
                        </p>
                    </div>

                    <div className="py-1">
                        <Button
                            onClick={onLogout}
                            variant="ghost"
                            className="h-auto w-full justify-start px-4 py-2.5 text-left text-[13px] text-destructive hover:bg-destructive/10"
                        >
                            <div className="rounded-lg bg-destructive/10 p-1.5">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                            </div>
                            <span className="font-medium">Đăng xuất</span>
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
