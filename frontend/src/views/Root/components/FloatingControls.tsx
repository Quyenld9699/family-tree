'use client';
import SearchBar from 'src/components/SearchBar/SearchBar';
import LoadingOverlay from 'src/components/LoadingOverlay/LoadingOverlay';
import { Button } from 'src/components/ui/button';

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
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                        />
                    </svg>
                </Button>
            )}
        </>
    );
}
