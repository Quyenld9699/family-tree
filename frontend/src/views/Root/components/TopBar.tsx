'use client';
import { Button } from 'src/components/ui/button';
interface TopBarProps {
    onOpenSearch: () => void;
    isSearchActive: boolean;
}

export default function TopBar({ onOpenSearch, isSearchActive }: TopBarProps) {
    return (
        <div className="flex items-center gap-2">
            {/* Search toggle button */}
            <Button
                onClick={onOpenSearch}
                variant={isSearchActive ? 'secondary' : 'outline'}
                size="icon-lg"
                title="Tìm kiếm"
                aria-label="Tìm kiếm"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                </svg>
                {isSearchActive && <span className="absolute -right-1 -top-1 size-2.5 rounded-full bg-primary" />}
            </Button>

        </div>
    );
}
