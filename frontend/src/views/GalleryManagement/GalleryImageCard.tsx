'use client';

import Image from 'next/image';
import { Check, Image as ImageIcon, Link2 } from 'lucide-react';
import type { AdminGalleryAsset } from 'src/types/adminGallery';
import { cloudinaryImageUrl } from 'src/utils/cloudinaryImageUrl';
import { Checkbox } from 'src/components/ui/checkbox';

type Props = {
    asset: AdminGalleryAsset;
    selected: boolean;
    viewMode: 'grid' | 'list';
    isFirstGridItem?: boolean;
    onToggleSelect: (publicId: string) => void;
    onOpen: (asset: AdminGalleryAsset) => void;
};

function formatBytes(bytes: number): string {
    if (!bytes) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    return (bytes / 1024 ** index).toFixed(index ? 1 : 0) + ' ' + units[index];
}

export default function GalleryImageCard({ asset, selected, viewMode, isFirstGridItem = false, onToggleSelect, onOpen }: Props) {
    const thumbnail = cloudinaryImageUrl(asset.url, { width: viewMode === 'grid' ? 480 : 144, height: 240 });
    const linkedCount = asset.linkedPeople.length + asset.linkedSpouseCount;
    const listSelectionStyle = selected ? 'border-primary bg-primary/[0.04]' : 'border-border/70 bg-card hover:border-primary/50 hover:bg-primary/[0.04]';

    if (viewMode === 'list') {
        return (
            <div className={`grid grid-cols-[auto_4.5rem_minmax(8rem,1.5fr)_minmax(5rem,.7fr)_minmax(5rem,.6fr)_minmax(6rem,.8fr)] items-center gap-3 rounded-xl border px-3 py-2 shadow-sm transition-colors sm:gap-4 sm:px-4 ${listSelectionStyle}`}>
                <Checkbox
                    aria-label={'Chọn ' + asset.publicId}
                    checked={selected}
                    onCheckedChange={() => onToggleSelect(asset.publicId)}
                />
                <button type="button" onClick={() => onOpen(asset)} className="relative h-12 w-[4.5rem] cursor-pointer overflow-hidden rounded-md bg-muted">
                    {asset.available && <Image src={thumbnail} alt="" fill unoptimized sizes="72px" className="object-cover" />}
                </button>
                <button type="button" onClick={() => onOpen(asset)} className="min-w-0 cursor-pointer text-left">
                    <span className="block truncate text-sm font-medium">{asset.publicId}</span>
                    <span className="block text-xs text-muted-foreground">{asset.format.toUpperCase() || '—'}</span>
                </button>
                <span className="text-sm text-muted-foreground">{formatBytes(asset.bytes)}</span>
                <span className="text-sm text-muted-foreground">{asset.width && asset.height ? asset.width + ' × ' + asset.height : '—'}</span>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Link2 className="size-3.5" aria-hidden="true" />
                    {linkedCount ? linkedCount + ' liên kết' : 'Chưa liên kết'}
                </span>
            </div>
        );
    }

    return (
        <article
            className={
                'group overflow-hidden rounded-xl bg-card shadow-sm ring-1 transition-[background-color,box-shadow,ring-color] ' +
                (selected ? 'bg-primary/[0.04] ring-primary' : 'ring-border/70 hover:bg-primary/[0.04] hover:ring-primary/50 hover:shadow-md')
            }
        >
            <div className="relative aspect-[4/3] cursor-pointer bg-muted" onClick={() => onOpen(asset)}>
                {asset.available ? (
                    <Image src={thumbnail} alt={asset.publicId} fill unoptimized loading={isFirstGridItem ? 'eager' : 'lazy'} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
                ) : (
                    <div className="flex h-full items-center justify-center text-muted-foreground">
                        <ImageIcon className="size-8" aria-hidden="true" />
                    </div>
                )}
                <Checkbox
                    aria-label={'Chọn ' + asset.publicId}
                    checked={selected}
                    onCheckedChange={() => onToggleSelect(asset.publicId)}
                    onClick={(event) => event.stopPropagation()}
                    className="absolute top-3 left-3"
                />
                {selected && (
                    <span className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3.5" aria-hidden="true" />
                    </span>
                )}
            </div>
            <button type="button" onClick={() => onOpen(asset)} className="block w-full cursor-pointer p-3 text-left">
                <span className="block truncate text-sm font-medium">{asset.publicId}</span>
                <span className="mt-1 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span>{formatBytes(asset.bytes)}</span>
                    <span>{asset.format.toUpperCase() || '—'}</span>
                </span>
            </button>
        </article>
    );
}
