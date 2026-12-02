'use client';

import React from 'react';
import { Button } from 'src/components/ui/button';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />

            {/* Modal Content */}
            <div className="relative mx-3 flex w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-lg md:mx-4" style={{ maxHeight: '90dvh' }}>
                {/* Header */}
                <div className="flex flex-shrink-0 items-center justify-between border-b border-border px-4 py-3 md:px-6 md:py-4">
                    <h2 className="truncate pr-2 text-[15px] font-semibold text-foreground md:text-[17px]">
                        {title}
                    </h2>
                    <Button
                        onClick={onClose}
                        variant="ghost"
                        size="icon-lg"
                        aria-label="Đóng"
                    >
                        &times;
                    </Button>
                </div>

                {/* Body — scrollable */}
                <div className="flex-1 overflow-y-auto bg-background px-4 py-4 text-foreground md:px-6 md:py-5" style={{ WebkitOverflowScrolling: 'touch' } as React.CSSProperties}>
                    {children}
                </div>
            </div>
        </div>
    );
}
