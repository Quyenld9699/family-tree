import React from 'react';

interface LoadingOverlayProps {
    isLoading: boolean;
    message?: string;
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ isLoading, message = 'Đang tải dữ liệu gia phả...' }) => {
    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/75 backdrop-blur-[1px]">
            <div className="flex flex-col items-center">
                <div className="size-12 animate-spin rounded-full border-4 border-muted border-t-primary"></div>
                <p className="mt-4 text-base font-semibold text-foreground">{message}</p>
            </div>
        </div>
    );
};

export default LoadingOverlay;
