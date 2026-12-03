'use client';
import { Button } from 'src/components/ui/button';
import { Search } from 'lucide-react';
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
                <Search className="size-4" aria-hidden="true" />
                {isSearchActive && <span className="absolute -right-1 -top-1 size-2.5 rounded-full bg-primary" />}
            </Button>

        </div>
    );
}
