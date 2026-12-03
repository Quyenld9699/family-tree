'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
    ArrowDownUp,
    ChevronLeft,
    ChevronRight,
    Copy,
    HardDrive,
    Image as ImageIcon,
    LayoutGrid,
    List,
    LoaderCircle,
    RefreshCw,
    Search,
    Trash2,
    WandSparkles,
} from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from 'src/context/AuthContext';
import galleryService from 'src/services/galleryService';
import type { AdminGalleryAsset, OptimizeGalleryImageOptions } from 'src/types/adminGallery';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from 'src/components/ui/select';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from 'src/components/ui/dialog';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from 'src/components/ui/sheet';
import GalleryImageCard from './GalleryImageCard';

type ViewMode = 'grid' | 'list';
type DialogMode = 'delete' | 'optimize' | null;

const LIST_KEY = ['gallery-admin-assets'] as const;
const SUMMARY_KEY = ['gallery-admin-summary'] as const;
const USAGE_KEY = ['gallery-admin-usage'] as const;

function formatBytes(bytes: number | null | undefined): string {
    if (bytes === null || bytes === undefined || !Number.isFinite(bytes)) return '—';
    if (bytes === 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    return (bytes / 1024 ** index).toFixed(index ? 1 : 0) + ' ' + units[index];
}

function formatDate(value?: string): string {
    if (!value) return '—';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString('vi-VN');
}

function errorText(error: unknown): string {
    const response = (error as { response?: { data?: { message?: string } } })?.response;
    return response?.data?.message || (error instanceof Error ? error.message : 'Có lỗi xảy ra.');
}

export default function GalleryManagement() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { isAdmin, loading: authLoading } = useAuth();

    const [viewMode, setViewMode] = useState<ViewMode>('grid');
    const [searchDraft, setSearchDraft] = useState('');
    const [search, setSearch] = useState('');
    const [folder, setFolder] = useState('');
    const [linked, setLinked] = useState<'all' | 'linked' | 'unlinked'>('all');
    const [sort, setSort] = useState<'createdAt' | 'bytes'>('createdAt');
    const [order, setOrder] = useState<'asc' | 'desc'>('desc');
    const [cursors, setCursors] = useState<Array<string | null>>([null]);
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [preview, setPreview] = useState<AdminGalleryAsset | null>(null);
    const [dialogMode, setDialogMode] = useState<DialogMode>(null);
    const [maxWidth, setMaxWidth] = useState('1920');
    const [maxHeight, setMaxHeight] = useState('');
    const [quality, setQuality] = useState<OptimizeGalleryImageOptions['quality']>('auto:good');
    const [refreshingUsage, setRefreshingUsage] = useState(false);
    const [busy, setBusy] = useState(false);

    const pageIndex = cursors.length - 1;
    const cursor = cursors[pageIndex] ?? null;
    const queryParams = useMemo(
        () => ({
            cursor,
            limit: 24,
            q: search || undefined,
            folder: folder.trim() || undefined,
            linked,
            sort,
            order,
        }),
        [cursor, search, folder, linked, sort, order],
    );

    const summaryQuery = useQuery({
        queryKey: SUMMARY_KEY,
        queryFn: galleryService.getAdminSummary,
        enabled: isAdmin,
        staleTime: 5 * 60 * 1000,
    });
    const assetsQuery = useQuery({
        queryKey: [...LIST_KEY, queryParams],
        queryFn: () => galleryService.listAdminAssets(queryParams),
        enabled: isAdmin && !summaryQuery.isLoading,
        staleTime: 60 * 1000,
        placeholderData: (previous) => previous,
    });
    const usageQuery = useQuery({
        queryKey: USAGE_KEY,
        queryFn: () => galleryService.getAdminUsage(),
        enabled: isAdmin,
        staleTime: 5 * 60 * 1000,
    });

    useEffect(() => {
        if (!authLoading && !isAdmin) router.replace('/');
    }, [authLoading, isAdmin, router]);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            const nextSearch = searchDraft.trim();
            if (search !== nextSearch) {
                setSearch(nextSearch);
                setCursors([null]);
                setSelectedIds(new Set());
            }
        }, 250);
        return () => window.clearTimeout(timeoutId);
    }, [searchDraft, search]);

    const resetPagination = useCallback(() => {
        setCursors([null]);
        setSelectedIds(new Set());
    }, []);

    const items = assetsQuery.data?.items ?? [];
    const selectedAssets = items.filter((item) => selectedIds.has(item.publicId));
    const allPageSelected = items.length > 0 && items.every((item) => selectedIds.has(item.publicId));

    const toggleSelected = (publicId: string) => {
        setSelectedIds((current) => {
            const next = new Set(current);
            if (next.has(publicId)) next.delete(publicId);
            else next.add(publicId);
            return next;
        });
    };

    const togglePageSelection = () => {
        setSelectedIds(allPageSelected ? new Set() : new Set(items.map((item) => item.publicId)));
    };

    const refreshUsage = async () => {
        setRefreshingUsage(true);
        try {
            const freshUsage = await galleryService.getAdminUsage(true);
            queryClient.setQueryData(USAGE_KEY, freshUsage);
        } catch (error) {
            toast.error('Không thể tải dung lượng Cloudinary: ' + errorText(error));
        } finally {
            setRefreshingUsage(false);
        }
    };

    const refreshGallery = async () => {
        await Promise.all([
            queryClient.invalidateQueries({ queryKey: LIST_KEY }),
            queryClient.invalidateQueries({ queryKey: SUMMARY_KEY }),
        ]);
    };

    const runSelectedAction = async (action: 'delete' | 'optimize') => {
        const targets = [...selectedAssets];
        if (!targets.length) return;
        setBusy(true);

        let cursorIndex = 0;
        let completed = 0;
        let unchanged = 0;
        let partial = 0;
        let failed = 0;
        let bytesSaved = 0;

        const worker = async () => {
            while (cursorIndex < targets.length) {
                const asset = targets[cursorIndex++];
                const galleryId = asset.galleryIds[0];
                if (!galleryId) {
                    failed += 1;
                    continue;
                }
                try {
                    const result =
                        action === 'delete'
                            ? await galleryService.deleteAdminAsset(galleryId)
                            : await galleryService.optimizeAdminAsset(galleryId, {
                                  maxWidth: maxWidth.trim() ? Number(maxWidth) : undefined,
                                  maxHeight: maxHeight.trim() ? Number(maxHeight) : undefined,
                                  quality,
                              });
                    if (result.status === 'partial') partial += 1;
                    else if (result.status === 'unchanged') unchanged += 1;
                    else completed += 1;
                    if (result.oldBytes !== undefined && result.newBytes !== undefined) {
                        bytesSaved += Math.max(0, result.oldBytes - result.newBytes);
                    }
                } catch {
                    failed += 1;
                }
            }
        };

        await Promise.all(Array.from({ length: Math.min(2, targets.length) }, worker));
        setBusy(false);
        setDialogMode(null);
        setSelectedIds(new Set());
        await refreshGallery();

        if (failed || partial) {
            toast.error(
                'Hoàn tất ' +
                    completed +
                    ', giữ nguyên ' +
                    unchanged +
                    ', cần kiểm tra ' +
                    partial +
                    ', lỗi ' +
                    failed +
                    ' ảnh.',
            );
        } else if (action === 'optimize' && unchanged === targets.length) {
            toast.info('Ảnh mới không nhẹ hơn ảnh hiện tại nên không thay đổi ảnh gốc.');
        } else if (action === 'optimize') {
            toast.success('Đã tối ưu ' + completed + ' ảnh, giảm ' + formatBytes(bytesSaved) + '.');
        } else {
            toast.success('Đã xóa ' + completed + ' ảnh.');
        }
    };

    if (authLoading || (!isAdmin && !authLoading)) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center text-muted-foreground">
                {authLoading ? <LoaderCircle className="size-5 animate-spin" /> : null}
                <span className="ml-2 text-sm">{authLoading ? 'Đang kiểm tra quyền truy cập…' : ''}</span>
            </div>
        );
    }

    const globalSummary = summaryQuery.data;
    const usage = usageQuery.data;
    const filteredTotal = assetsQuery.data?.totalCount ?? 0;

    return (
        <main className="min-h-full bg-background px-4 py-5 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-[1440px] space-y-5">
                <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Quản lý media</p>
                        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">Thư viện ảnh</h1>
                        <p className="mt-1 text-sm text-muted-foreground">Ảnh đã lưu trong thư viện của gia phả</p>
                    </div>
                    <Button variant="outline" onClick={refreshUsage} disabled={refreshingUsage}>
                        <RefreshCw className={refreshingUsage ? 'animate-spin' : ''} aria-hidden="true" />
                        Làm mới dung lượng
                    </Button>
                </section>

                <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    <article className="rounded-xl bg-card p-4 shadow-sm ring-1 ring-border/70">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <ImageIcon className="size-4" aria-hidden="true" />
                            Dung lượng ảnh của website
                        </div>
                        <p className="mt-2 text-2xl font-semibold">{globalSummary ? formatBytes(globalSummary.totalBytes) : '—'}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                            {globalSummary ? globalSummary.imageCount + ' ảnh' : summaryQuery.isLoading ? 'Đang tính…' : 'Không tải được tổng quan'}
                            {globalSummary && globalSummary.unavailableCount > 0 ? ' · ' + globalSummary.unavailableCount + ' ảnh không còn trên Cloudinary' : ''}
                        </p>
                    </article>

                    <article className="rounded-xl bg-card p-4 shadow-sm ring-1 ring-border/70">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <HardDrive className="size-4" aria-hidden="true" />
                            Cloudinary đã dùng
                        </div>
                        <p className="mt-2 text-2xl font-semibold">{usage ? formatBytes(usage.storageUsage) : '—'}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                            {usage
                                ? usage.storageLimit === null
                                    ? 'Hạn mức storage chưa được Cloudinary cung cấp'
                                    : 'Trong tổng ' + formatBytes(usage.storageLimit) + (usage.plan ? ' · gói ' + usage.plan : '')
                                : usageQuery.isLoading
                                  ? 'Đang đọc Usage API…'
                                  : 'Không tải được Usage API'}
                        </p>
                    </article>

                    <article className="rounded-xl bg-card p-4 shadow-sm ring-1 ring-border/70">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <HardDrive className="size-4" aria-hidden="true" />
                            Dung lượng còn trống
                        </div>
                        <p className="mt-2 text-2xl font-semibold">
                            {usage?.storageRemaining === null || !usage ? '—' : formatBytes(usage.storageRemaining)}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                            {usage?.creditsUsage !== undefined && usage.creditsLimit !== undefined
                                ? 'Credits: ' + usage.creditsUsage + ' / ' + usage.creditsLimit
                                : usage?.lastUpdated
                                  ? 'Cập nhật ' + formatDate(usage.lastUpdated)
                                  : 'Theo Usage API toàn account Cloudinary'}
                        </p>
                    </article>
                </section>

                {!globalSummary?.metadataComplete && (
                    <div className="rounded-lg bg-muted/60 px-3 py-2 text-sm text-muted-foreground">
                        Đang đối chiếu metadata các ảnh cũ với Cloudinary. Tổng dung lượng sẽ đầy đủ sau khi hoàn tất.
                        {summaryQuery.isError && (
                            <Button variant="ghost" size="sm" className="ml-2" onClick={() => summaryQuery.refetch()}>
                                Thử lại
                            </Button>
                        )}
                    </div>
                )}

                <section className="space-y-3">
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,11rem)_minmax(0,13rem)_minmax(0,13rem)_auto_auto] lg:items-center">
                        <label className="relative min-w-0 sm:col-span-2 lg:col-span-1">
                            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                            <Input
                                value={searchDraft}
                                onChange={(event) => setSearchDraft(event.target.value)}
                                placeholder="Tìm theo public ID hoặc mô tả…"
                                aria-label="Tìm ảnh"
                                className="pl-9"
                            />
                        </label>
                        <Input
                            value={folder}
                            onChange={(event) => {
                                setFolder(event.target.value);
                                resetPagination();
                            }}
                            placeholder="Lọc theo folder"
                            aria-label="Lọc folder"
                            className="w-full min-w-0"
                        />
                        <div className="min-w-0">
                            <Select
                                value={linked}
                                onValueChange={(value) => {
                                    setLinked(value as typeof linked);
                                    resetPagination();
                                }}
                            >
                                <SelectTrigger aria-label="Lọc ảnh theo liên kết hồ sơ" className="h-9 w-full"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Mọi ảnh</SelectItem>
                                    <SelectItem value="linked">Có liên kết hồ sơ</SelectItem>
                                    <SelectItem value="unlinked">Chưa liên kết</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="min-w-0">
                            <Select
                                value={sort}
                                onValueChange={(value) => {
                                    setSort(value as typeof sort);
                                    resetPagination();
                                }}
                            >
                                <SelectTrigger aria-label="Sắp xếp ảnh" className="h-9 w-full"><SelectValue /></SelectTrigger>
                                <SelectContent><SelectItem value="createdAt">Ngày thêm</SelectItem><SelectItem value="bytes">Dung lượng</SelectItem></SelectContent>
                            </Select>
                        </div>
                        <Button
                            variant="outline"
                            size="icon"
                            aria-label={order === 'desc' ? 'Đổi sang tăng dần' : 'Đổi sang giảm dần'}
                            title={order === 'desc' ? 'Đổi sang tăng dần' : 'Đổi sang giảm dần'}
                            className="justify-self-start"
                            onClick={() => {
                                setOrder((current) => (current === 'desc' ? 'asc' : 'desc'));
                                resetPagination();
                            }}
                        >
                            <ArrowDownUp aria-hidden="true" />
                        </Button>
                        <div className="flex gap-1 justify-self-start">
                            <Button
                                variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                                size="icon"
                                aria-label="Xem dạng lưới"
                                aria-pressed={viewMode === 'grid'}
                                onClick={() => setViewMode('grid')}
                            >
                                <LayoutGrid aria-hidden="true" />
                            </Button>
                            <Button
                                variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                                size="icon"
                                aria-label="Xem dạng danh sách"
                                aria-pressed={viewMode === 'list'}
                                onClick={() => setViewMode('list')}
                            >
                                <List aria-hidden="true" />
                            </Button>
                        </div>
                    </div>

                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                            <Button variant="outline" size="sm" onClick={togglePageSelection} disabled={!items.length || busy}>
                                {allPageSelected ? 'Bỏ chọn trang' : 'Chọn trang'}
                            </Button>
                            <span>{filteredTotal} ảnh trong kết quả · {formatBytes(assetsQuery.data?.totalBytes)}</span>
                            {selectedIds.size > 0 && <span>· Đã chọn {selectedIds.size}</span>}
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setDialogMode('optimize')}
                                disabled={!selectedAssets.length || busy || selectedAssets.some((asset) => !asset.available)}
                            >
                                <WandSparkles aria-hidden="true" />
                                Tối ưu ảnh
                            </Button>
                            <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => setDialogMode('delete')}
                                disabled={!selectedAssets.length || busy}
                            >
                                <Trash2 aria-hidden="true" />
                                Xóa ảnh
                            </Button>
                        </div>
                    </div>

                    {assetsQuery.isError ? (
                        <div className="rounded-xl bg-card p-8 text-center shadow-sm ring-1 ring-border/70">
                            <p className="font-medium">Không tải được thư viện ảnh</p>
                            <p className="mt-1 text-sm text-muted-foreground">{errorText(assetsQuery.error)}</p>
                            <Button variant="outline" className="mt-4" onClick={() => assetsQuery.refetch()}>
                                Tải lại
                            </Button>
                        </div>
                    ) : assetsQuery.isLoading ? (
                        <div className="flex min-h-56 items-center justify-center text-muted-foreground">
                            <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
                            <span className="ml-2 text-sm">Đang tải thư viện ảnh…</span>
                        </div>
                    ) : items.length === 0 ? (
                        <div className="flex min-h-64 flex-col items-center justify-center rounded-xl bg-card px-5 text-center shadow-sm ring-1 ring-border/70">
                            <ImageIcon className="size-9 text-muted-foreground" aria-hidden="true" />
                            <p className="mt-3 font-medium">Chưa có ảnh phù hợp</p>
                            <p className="mt-1 text-sm text-muted-foreground">Thử thay đổi nội dung tìm kiếm hoặc bộ lọc.</p>
                        </div>
                    ) : viewMode === 'grid' ? (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                            {items.map((asset, index) => (
                                <GalleryImageCard
                                    key={asset.publicId}
                                    asset={asset}
                                    selected={selectedIds.has(asset.publicId)}
                                    viewMode="grid"
                                    isFirstGridItem={index === 0}
                                    onToggleSelect={toggleSelected}
                                    onOpen={setPreview}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-2 overflow-x-auto pb-1">
                            <div className="grid min-w-[760px] grid-cols-[auto_4.5rem_minmax(8rem,1.5fr)_minmax(5rem,.7fr)_minmax(5rem,.6fr)_minmax(6rem,.8fr)] gap-3 px-3 text-xs font-medium tracking-wide text-muted-foreground uppercase sm:gap-4 sm:px-4">
                                <button type="button" onClick={togglePageSelection} aria-label="Chọn trang" className="cursor-pointer">#</button>
                                <span>Ảnh</span>
                                <span>Tên / public ID</span>
                                <span>Dung lượng</span>
                                <span>Kích thước</span>
                                <span>Liên kết</span>
                            </div>
                            <div className="min-w-[760px] space-y-2">
                                {items.map((asset) => (
                                    <GalleryImageCard
                                        key={asset.publicId}
                                        asset={asset}
                                        selected={selectedIds.has(asset.publicId)}
                                        viewMode="list"
                                        onToggleSelect={toggleSelected}
                                        onOpen={setPreview}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    <footer className="flex items-center justify-between rounded-xl bg-card px-3 py-2 shadow-sm ring-1 ring-border/70">
                        <span className="text-sm text-muted-foreground">Trang {pageIndex + 1} · {items.length} ảnh</span>
                        <div className="flex gap-1">
                            <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label="Trang trước"
                                disabled={pageIndex === 0 || assetsQuery.isFetching || busy}
                                onClick={() => {
                                    setCursors((current) => current.slice(0, -1));
                                    setSelectedIds(new Set());
                                }}
                            >
                                <ChevronLeft aria-hidden="true" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label="Trang sau"
                                disabled={!assetsQuery.data?.nextCursor || assetsQuery.isFetching || busy}
                                onClick={() => {
                                    const next = assetsQuery.data?.nextCursor;
                                    if (!next) return;
                                    setCursors((current) => [...current, next]);
                                    setSelectedIds(new Set());
                                }}
                            >
                                <ChevronRight aria-hidden="true" />
                            </Button>
                        </div>
                    </footer>
                </section>
            </div>

            <Dialog open={dialogMode === 'delete'} onOpenChange={(open) => !open && setDialogMode(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Xóa {selectedAssets.length} ảnh?</DialogTitle>
                        <DialogDescription>
                            Ảnh sẽ bị xóa khỏi Cloudinary cùng các bản ghi Gallery liên quan. Avatar đang dùng những ảnh này sẽ trở về ảnh mặc định.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDialogMode(null)} disabled={busy}>Hủy</Button>
                        <Button variant="destructive" onClick={() => runSelectedAction('delete')} disabled={busy}>
                            {busy ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <Trash2 aria-hidden="true" />}
                            Xác nhận xóa
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={dialogMode === 'optimize'} onOpenChange={(open) => !open && setDialogMode(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Tối ưu {selectedAssets.length} ảnh</DialogTitle>
                        <DialogDescription>
                            Tạo bản WebP mới; chỉ thay và xóa bản cũ nếu file mới nhẹ hơn. Các hồ sơ dùng avatar sẽ được cập nhật theo.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <label className="space-y-1 text-sm">
                            <span className="text-muted-foreground">Chiều rộng tối đa (px)</span>
                            <Input type="number" min={1} max={6000} value={maxWidth} onChange={(event) => setMaxWidth(event.target.value)} placeholder="Không resize" />
                        </label>
                        <label className="space-y-1 text-sm">
                            <span className="text-muted-foreground">Chiều cao tối đa (px)</span>
                            <Input type="number" min={1} max={6000} value={maxHeight} onChange={(event) => setMaxHeight(event.target.value)} placeholder="Giữ tỷ lệ ảnh" />
                        </label>
                        <label className="space-y-1 text-sm sm:col-span-2">
                            <span className="text-muted-foreground">Chất lượng</span>
                            <Select
                                value={quality}
                                onValueChange={(value) => setQuality(value as typeof quality)}
                            >
                                <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="auto:good">Cân bằng chất lượng / dung lượng</SelectItem>
                                    <SelectItem value="auto:best">Ưu tiên chất lượng</SelectItem>
                                </SelectContent>
                            </Select>
                        </label>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDialogMode(null)} disabled={busy}>Hủy</Button>
                        <Button onClick={() => runSelectedAction('optimize')} disabled={busy}>
                            {busy ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <WandSparkles aria-hidden="true" />}
                            Tạo WebP và thay ảnh cũ
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Sheet open={Boolean(preview)} onOpenChange={(open) => !open && setPreview(null)}>
                <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-xl">
                    {preview && (
                        <>
                            <SheetHeader className="border-b border-border pb-3">
                                <SheetTitle className="break-all">{preview.publicId}</SheetTitle>
                                <SheetDescription>
                                    {formatBytes(preview.bytes)} · {preview.format.toUpperCase() || 'Định dạng chưa rõ'}
                                    {preview.width && preview.height ? ' · ' + preview.width + ' × ' + preview.height + ' px' : ''}
                                </SheetDescription>
                            </SheetHeader>
                            <div className="space-y-4 px-4 pb-6">
                                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                                    {preview.available ? (
                                        <Image src={preview.url} alt={preview.publicId} fill unoptimized sizes="(max-width: 640px) 100vw, 560px" className="object-contain" />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-sm text-muted-foreground">Ảnh không còn trên Cloudinary</div>
                                    )}
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={async () => {
                                            await navigator.clipboard.writeText(preview.url);
                                            toast.success('Đã copy URL ảnh');
                                        }}
                                    >
                                        <Copy aria-hidden="true" /> Copy URL
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={async () => {
                                            await navigator.clipboard.writeText(preview.publicId);
                                            toast.success('Đã copy public ID');
                                        }}
                                    >
                                        <Copy aria-hidden="true" /> Copy public ID
                                    </Button>
                                </div>
                                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-lg bg-muted/50 p-3 text-sm">
                                    <dt className="text-muted-foreground">Folder</dt><dd className="break-all">{preview.folder || '—'}</dd>
                                    <dt className="text-muted-foreground">Ngày thêm</dt><dd>{formatDate(preview.createdAt)}</dd>
                                    <dt className="text-muted-foreground">Trạng thái</dt><dd>{preview.available ? 'Đang lưu trên Cloudinary' : 'Không khả dụng'}</dd>
                                    <dt className="text-muted-foreground">Gallery entries</dt><dd>{preview.galleryIds.length}</dd>
                                </dl>
                                {preview.linkedPeople.length > 0 && (
                                    <section className="space-y-2">
                                        <h3 className="text-sm font-medium">Hồ sơ đang dùng ảnh</h3>
                                        {preview.linkedPeople.map((person) => (
                                            <Link key={person.id} href="/persons" className="block rounded-lg bg-muted/50 px-3 py-2 text-sm hover:bg-muted">
                                                {person.name}
                                            </Link>
                                        ))}
                                    </section>
                                )}
                            </div>
                        </>
                    )}
                </SheetContent>
            </Sheet>
        </main>
    );
}

