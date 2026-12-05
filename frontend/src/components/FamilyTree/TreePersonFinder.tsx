'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Panel, useReactFlow } from '@xyflow/react';
import { Camera, LoaderCircle, Maximize, Minus, Plus, Search, UsersRound } from 'lucide-react';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import { Tooltip, TooltipContent, TooltipTrigger } from 'src/components/ui/tooltip';
import { exportTreeAsImage, type TreeImageFormat } from 'src/utils/treeImageExport';
import { toast } from 'react-toastify';

interface TreePersonOption {
    id: string;
    name: string;
}

interface TreePersonFinderProps {
    people: TreePersonOption[];
}

function normalizeSearch(value: string) {
    return value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .trim()
        .toLocaleLowerCase('vi');
}

export default function TreePersonFinder({ people }: TreePersonFinderProps) {
    const { fitView, getNodes, zoomIn, zoomOut } = useReactFlow();
    const [isOpen, setIsOpen] = useState(false);
    const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
    const [isExporting, setIsExporting] = useState(false);
    const [search, setSearch] = useState('');
    const containerRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    const sortedPeople = useMemo(() => {
        if (!isOpen) return [];
        return [...people].sort((a, b) => a.name.localeCompare(b.name, 'vi'));
    }, [isOpen, people]);

    const filteredPeople = useMemo(() => {
        const query = normalizeSearch(search);
        return sortedPeople.filter((person) => !query || normalizeSearch(person.name).includes(query));
    }, [search, sortedPeople]);

    useEffect(() => {
        if (!isOpen) return;

        searchInputRef.current?.focus();
        const handlePointerDown = (event: PointerEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) setIsOpen(false);
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
                setIsExportMenuOpen(false);
            }
        };

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    useEffect(() => {
        if (!isExportMenuOpen) return;

        const handlePointerDown = (event: PointerEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) setIsExportMenuOpen(false);
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsExportMenuOpen(false);
        };
        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isExportMenuOpen]);

    const handleSelect = (personId: string) => {
        void fitView({ nodes: [{ id: personId }], padding: 0.6, duration: 350, maxZoom: 1.2 });
        setIsOpen(false);
        setSearch('');
    };

    const handleExport = async (format: TreeImageFormat) => {
        setIsExportMenuOpen(false);
        setIsExporting(true);
        try {
            const actualFormat = await exportTreeAsImage(getNodes(), format);
            if (format === 'webp' && actualFormat !== 'webp') {
                toast.info('Trình duyệt không hỗ trợ WebP, đã tải ảnh PNG thay thế.');
            } else {
                toast.success(`Đã tải cây gia phả dạng ${actualFormat.toUpperCase()}.`);
            }
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Không thể chụp ảnh cây gia phả.');
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <Panel position="bottom-left" className="!pointer-events-auto !z-20 !mb-5 !ml-5">
            <div ref={containerRef} className="relative">
                {isExportMenuOpen && (
                    <div role="menu" aria-label="Chọn định dạng ảnh" className="absolute bottom-0 left-full z-50 ml-2 min-w-32 rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg">
                        <Button type="button" role="menuitem" variant="ghost" className="h-9 w-full cursor-pointer justify-start text-sm" onClick={() => void handleExport('png')}>
                            Tải ảnh PNG
                        </Button>
                        <Button type="button" role="menuitem" variant="ghost" className="h-9 w-full cursor-pointer justify-start text-sm" onClick={() => void handleExport('webp')}>
                            Tải ảnh WebP
                        </Button>
                    </div>
                )}
                {isOpen && (
                    <div
                        role="dialog"
                        aria-label="Tìm người trong cây gia phả"
                        className="absolute bottom-full left-0 mb-2 w-72 max-w-[calc(100vw-5rem)] overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-lg"
                    >
                        <div className="border-b border-border p-3">
                            <label htmlFor="tree-person-search" className="sr-only">Tìm theo tên</label>
                            <div className="relative">
                                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                                <Input
                                    ref={searchInputRef}
                                    id="tree-person-search"
                                    type="search"
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder="Tìm theo tên..."
                                    className="h-10 pl-9"
                                />
                            </div>
                            <p className="mt-2 text-xs text-muted-foreground">Hiển thị {filteredPeople.length}/{people.length} người</p>
                        </div>
                        <div className="max-h-[min(50vh,360px)] overflow-y-auto p-1.5">
                            {filteredPeople.length ? (
                                filteredPeople.map((person) => (
                                    <Button
                                        key={person.id}
                                        type="button"
                                        onClick={() => handleSelect(person.id)}
                                        variant="ghost"
                                        className="h-auto w-full cursor-pointer justify-start gap-2 rounded-md px-2.5 py-2 text-left text-sm font-normal"
                                    >
                                        <UsersRound className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                                        <span className="truncate">{person.name}</span>
                                    </Button>
                                ))
                            ) : (
                                <p className="px-3 py-6 text-center text-sm text-muted-foreground">Không tìm thấy người phù hợp</p>
                            )}
                        </div>
                    </div>
                )}
                <div className="flex flex-col items-center rounded-xl border border-border bg-card/95 p-1 shadow-lg backdrop-blur-sm">
                    <Button
                        type="button"
                        variant={isOpen ? 'secondary' : 'ghost'}
                        size="icon"
                        className="size-9 cursor-pointer rounded-lg"
                        onClick={() => setIsOpen((open) => !open)}
                        aria-label="Tìm người trong cây gia phả"
                        aria-haspopup="dialog"
                        aria-expanded={isOpen}
                        title="Tìm người trong cây gia phả"
                    >
                        <Search className="size-4" aria-hidden="true" />
                    </Button>
                    <div className="my-1 h-px w-6 bg-border" aria-hidden="true" />
                    <Button type="button" variant="ghost" size="icon" className="size-9 cursor-pointer rounded-lg" onClick={() => void zoomIn({ duration: 180 })} aria-label="Phóng to cây gia phả" title="Phóng to">
                        <Plus className="size-4" aria-hidden="true" />
                    </Button>
                    <Button type="button" variant="ghost" size="icon" className="size-9 cursor-pointer rounded-lg" onClick={() => void zoomOut({ duration: 180 })} aria-label="Thu nhỏ cây gia phả" title="Thu nhỏ">
                        <Minus className="size-4" aria-hidden="true" />
                    </Button>
                    <Button type="button" variant="ghost" size="icon" className="size-9 cursor-pointer rounded-lg" onClick={() => void fitView({ duration: 250 })} aria-label="Căn vừa toàn bộ cây gia phả" title="Căn vừa màn hình">
                        <Maximize className="size-4" aria-hidden="true" />
                    </Button>
                    <div className="my-1 h-px w-6 bg-border" aria-hidden="true" />
                    <Tooltip>
                        <TooltipTrigger render={
                            <Button
                                type="button"
                                variant={isExportMenuOpen ? 'secondary' : 'ghost'}
                                size="icon"
                                className="size-9 cursor-pointer rounded-lg"
                                onClick={() => setIsExportMenuOpen((open) => !open)}
                                aria-label="Chụp ảnh cây gia phả"
                                aria-haspopup="menu"
                                aria-expanded={isExportMenuOpen}
                                disabled={isExporting || people.length === 0}
                            >
                                {isExporting ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Camera className="size-4" aria-hidden="true" />}
                            </Button>
                        } />
                        <TooltipContent side="right">{isExporting ? 'Đang tạo ảnh...' : 'Chụp ảnh toàn bộ cây gia phả'}</TooltipContent>
                    </Tooltip>
                </div>
            </div>
        </Panel>
    );
}
