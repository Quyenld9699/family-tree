'use client';

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Link from 'next/link';
import { Button } from 'src/components/ui/button';

export default function GuestLoginPage() {
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { loginGuest } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting) return;
        setError('');
        setIsSubmitting(true);
        try {
            await loginGuest(code);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Mã khách không hợp lệ hoặc đã hết hạn');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center relative" style={{ backgroundColor: 'var(--popover)' }}>
            <Link href="/" className="absolute top-4 left-4 flex items-center gap-1.5 text-[13px] font-medium" style={{ color: 'var(--muted-foreground)' }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Quay lại trang chủ
            </Link>

            <div className="relative p-6 md:p-8 rounded-[24px] border w-full max-w-sm mx-4" style={{ backgroundColor: 'var(--muted)', borderColor: 'var(--border)' }}>
                {isSubmitting && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-[24px] bg-background/80 backdrop-blur-sm">
                        <div className="flex flex-col items-center gap-2">
                            <div className="animate-spin rounded-full h-8 w-8 border-2 border-t-transparent" style={{ borderColor: '#1a3a3a', borderTopColor: 'transparent' }} />
                            <p className="text-[13px] font-medium" style={{ color: 'var(--foreground)' }}>Đang kiểm tra mã...</p>
                        </div>
                    </div>
                )}

                <h1 className="text-[24px] font-semibold mb-2 text-center" style={{ color: 'var(--foreground)', letterSpacing: '-0.5px' }}>
                    Đăng nhập Khách
                </h1>
                <p className="text-[13px] text-center mb-6" style={{ color: 'var(--muted-foreground)' }}>
                    Nhập mã được cấp bởi quản trị viên
                </p>
                {error && (
                    <div className="p-3 rounded-[10px] mb-4 text-[13px]" style={{ backgroundColor: '#fee2e2', color: '#ef4444' }}>
                        {error}
                    </div>
                )}
                <form onSubmit={handleSubmit}>
                    <div className="mb-5">
                        <label className="block text-[13px] font-medium mb-1.5" style={{ color: 'var(--foreground)' }}>
                            Mã truy cập
                        </label>
                        <input
                            type="text"
                            value={code}
                            onChange={(e) => setCode(e.target.value.toUpperCase())}
                            className="w-full px-4 py-2.5 text-[14px] border rounded-[12px] focus:outline-none uppercase tracking-widest"
                            style={{ backgroundColor: 'var(--popover)', borderColor: 'var(--border)', color: 'var(--foreground)' }}
                            placeholder="XXXX-XXXX"
                            required
                            disabled={isSubmitting}
                        />
                    </div>
                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full"
                    >
                        {isSubmitting ? 'Đang xác thực...' : 'Vào xem gia phả'}
                    </Button>
                </form>
                <div className="mt-4 text-center">
                    <Link href="/login" className="text-[13px]" style={{ color: 'var(--muted-foreground)' }}>
                        Đăng nhập Admin
                    </Link>
                </div>
            </div>

            <div className="mt-8 text-center text-[13px]" style={{ color: 'var(--muted-foreground)' }}>
                <p className="font-semibold mb-1" style={{ color: 'var(--foreground)' }}>Thông tin tác giả:</p>
                <p>Họ tên: Lê Đình Quyền</p>
                <p>
                    Gmail: <a href="mailto:quyenld9699@gmail.com" style={{ color: '#1a3a3a' }}>quyenld9699@gmail.com</a>
                </p>
                <p>
                    SĐT: <a href="tel:0941158376" style={{ color: '#1a3a3a' }}>0941158376</a>
                </p>
            </div>
        </div>
    );
}
