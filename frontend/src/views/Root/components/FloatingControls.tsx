'use client';
import SearchBar from 'src/components/SearchBar/SearchBar';
import LoadingOverlay from 'src/components/LoadingOverlay/LoadingOverlay';
import { Button } from 'src/components/ui/button';
import { House } from 'lucide-react';

interface FloatingControlsProps {
    isLoading: boolean;
    onSearch: (personId: string, generations: number) => void;
    isSearchActive: boolean;
    onResetSearch: () => void;
    searchOpen: boolean;
    onCloseSearch: () => void;
}

export default function FloatingControls({ isLoading, onSearch, isSearchActive, onResetSearch, searchOpen, onCloseSearch }: FloatingControlsProps) {
    return (
        <>
            {searchOpen && <SearchBar onSearch={onSearch} onClose={onCloseSearch} />}
            <LoadingOverlay isLoading={isLoading} />

            {isSearchActive && (
                <Button
                    onClick={onResetSearch}
                    variant="outline"
                    size="icon-lg"
                    className="fixed z-10"
                    style={{ bottom: '24px', right: '20px', top: 'auto' }}
                    title="Xem toàn bộ cây gia phả"
                    aria-label="Xem toàn bộ cây gia phả"
                >
                    <House className="size-5" aria-hidden="true" />
                </Button>
            )}
        </>
    );
}
