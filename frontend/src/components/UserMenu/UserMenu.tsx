'use client';

import React, { useState, useRef, useEffect } from 'react';
import { User } from '../../services/authService';
import { Button } from 'src/components/ui/button';
import { LogOut, UserRound } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from 'src/components/ui/tooltip';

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
            <Tooltip>
                <TooltipTrigger render={
                    <Button
                        onClick={() => setIsOpen(!isOpen)}
                        variant="ghost"
                        size="icon-lg"
                        className="cursor-pointer rounded-lg"
                        aria-label="Menu người dùng"
                    >
                        <UserRound className="size-5" aria-hidden="true" />
                    </Button>
                } />
                <TooltipContent side="bottom">Menu tài khoản</TooltipContent>
            </Tooltip>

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
                                <LogOut className="size-4 text-destructive" aria-hidden="true" />
                            </div>
                            <span className="font-medium">Đăng xuất</span>
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
