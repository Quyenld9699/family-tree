type ThumbnailSize = {
    width: number;
    height: number;
};

export function cloudinaryImageUrl(url: string, size: ThumbnailSize): string {
    try {
        const parsed = new URL(url);
        if (parsed.hostname !== 'res.cloudinary.com') return url;

        const segments = parsed.pathname.split('/').filter(Boolean);
        const uploadIndex = segments.findIndex((segment, index) => segment === 'upload' && segments[index - 1] === 'image');
        if (uploadIndex < 0) return url;

        const assetSegments = segments.slice(uploadIndex + 1);
        const versionIndex = assetSegments.findIndex((segment) => /^v\d+$/.test(segment));
        if (versionIndex < 0) return url;

        const transformations = [
            'c_limit',
            'w_' + Math.max(1, Math.round(size.width)),
            'h_' + Math.max(1, Math.round(size.height)),
            'f_auto',
            'q_auto:good',
        ].join(',');
        const nextSegments = [
            ...segments.slice(0, uploadIndex + 1),
            transformations,
            ...assetSegments.slice(versionIndex),
        ];
        parsed.pathname = '/' + nextSegments.join('/');
        return parsed.toString();
    } catch {
        return url;
    }
}
