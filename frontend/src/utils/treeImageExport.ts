import type { Node as FlowNode } from '@xyflow/react';
import { toBlob } from 'html-to-image';
import { PersonNodeHeight, PersonNodeWidth } from 'src/constants';

export type TreeImageFormat = 'png' | 'webp';

const EXPORT_PADDING = 40;
const MAX_IMAGE_DIMENSION = 12_000;
const MAX_IMAGE_PIXELS = 40_000_000;

function readDimension(value: unknown): number | undefined {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value === 'string') {
        const parsed = Number.parseFloat(value);
        if (Number.isFinite(parsed)) return parsed;
    }
    return undefined;
}

function getExportBounds(nodes: FlowNode[]) {
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (const node of nodes) {
        const style = node.style as React.CSSProperties | undefined;
        const width = node.measured?.width ?? node.width ?? node.initialWidth ?? readDimension(style?.width)
            ?? (node.type === 'person' ? PersonNodeWidth : node.type === 'relationship' ? PersonNodeWidth : 0);
        const height = node.measured?.height ?? node.height ?? node.initialHeight ?? readDimension(style?.height)
            ?? (node.type === 'person' ? PersonNodeHeight : node.type === 'relationship' ? PersonNodeWidth : 0);
        const [originX, originY] = node.origin ?? [0, 0];
        const x = node.position.x - width * originX;
        const y = node.position.y - height * originY;

        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x + width);
        maxY = Math.max(maxY, y + height);
    }

    return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}

export async function exportTreeAsImage(nodes: FlowNode[], format: TreeImageFormat): Promise<'png' | 'webp'> {
    if (nodes.length === 0) throw new Error('Cây gia phả chưa có dữ liệu để xuất.');

    const flowRoot = document.querySelector<HTMLElement>('.react-flow');
    if (!flowRoot) throw new Error('Không tìm thấy vùng hiển thị cây gia phả.');

    // React Flow virtualizes off-screen nodes; those nodes may not have measured
    // dimensions yet. Include dimensions declared in node styles and custom-node
    // defaults so the export bounds still cover the entire tree.
    const bounds = getExportBounds(nodes);
    const rawWidth = bounds.width + EXPORT_PADDING * 2;
    const rawHeight = bounds.height + EXPORT_PADDING * 2;
    const scale = Math.min(1, MAX_IMAGE_DIMENSION / rawWidth, MAX_IMAGE_DIMENSION / rawHeight, Math.sqrt(MAX_IMAGE_PIXELS / (rawWidth * rawHeight)));
    const width = Math.max(1, Math.ceil(bounds.width * scale + EXPORT_PADDING * 2));
    const height = Math.max(1, Math.ceil(bounds.height * scale + EXPORT_PADDING * 2));
    const viewportX = EXPORT_PADDING - bounds.x * scale;
    const viewportY = EXPORT_PADDING - bounds.y * scale;

    const exportContainer = document.createElement('div');
    exportContainer.style.position = 'fixed';
    exportContainer.style.left = '-100000px';
    exportContainer.style.top = '0';
    exportContainer.style.width = `${width}px`;
    exportContainer.style.height = `${height}px`;
    exportContainer.style.overflow = 'hidden';
    exportContainer.style.pointerEvents = 'none';
    exportContainer.style.zIndex = '-1';

    const exportRoot = flowRoot.cloneNode(true) as HTMLElement;
    exportRoot.style.position = 'relative';
    exportRoot.style.left = 'auto';
    exportRoot.style.top = 'auto';
    exportRoot.style.width = `${width}px`;
    exportRoot.style.height = `${height}px`;
    exportRoot.style.minWidth = '0';
    exportRoot.style.minHeight = '0';
    exportRoot.style.margin = '0';
    exportRoot.style.overflow = 'hidden';
    exportRoot.style.transform = 'none';
    exportRoot.style.backgroundColor = 'var(--background)';
    exportRoot.setAttribute('aria-hidden', 'true');

    exportRoot.querySelectorAll('.react-flow__panel, .react-flow__minimap, .react-flow__attribution, .react-flow__controls').forEach((element) => element.remove());

    const viewport = exportRoot.querySelector<HTMLElement>('.react-flow__viewport');
    if (!viewport) throw new Error('Không tìm thấy lớp vẽ cây gia phả.');
    viewport.style.width = `${width}px`;
    viewport.style.height = `${height}px`;
    viewport.style.transformOrigin = '0 0';
    viewport.style.transform = `translate(${viewportX}px, ${viewportY}px) scale(${scale})`;

    exportContainer.appendChild(exportRoot);
    document.body.appendChild(exportContainer);

    try {
        await document.fonts.ready;
        const blob = await toBlob(exportRoot, {
            backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--background').trim() || '#ffffff',
            pixelRatio: 1,
            quality: 0.95,
            skipFonts: true,
            type: format === 'webp' ? 'image/webp' : 'image/png',
        });

        if (!blob) throw new Error('Không thể tạo ảnh từ cây gia phả.');

        const actualFormat = blob.type === 'image/webp' ? 'webp' : 'png';
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `gia-pha-${new Date().toISOString().slice(0, 10)}.${actualFormat}`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
        return actualFormat;
    } finally {
        exportContainer.remove();
    }
}
