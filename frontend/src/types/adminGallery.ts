export type AdminGalleryLinkedPerson = {
    id: string;
    name: string;
    avatar?: string;
};

export type AdminGalleryAsset = {
    publicId: string;
    galleryIds: string[];
    url: string;
    bytes: number;
    format: string;
    width: number | null;
    height: number | null;
    folder: string | null;
    createdAt: string;
    available: boolean;
    linkedPeople: AdminGalleryLinkedPerson[];
    linkedSpouseCount: number;
};

export type AdminGalleryQuery = {
    cursor?: string | null;
    limit?: number;
    q?: string;
    folder?: string;
    linked?: 'all' | 'linked' | 'unlinked';
    sort?: 'createdAt' | 'bytes';
    order?: 'asc' | 'desc';
};

export type AdminGalleryAssetsResponse = {
    items: AdminGalleryAsset[];
    nextCursor: string | null;
    totalCount: number;
    totalBytes: number;
    unavailableCount: number;
    metadataPendingCount: number;
    metadataComplete: boolean;
};

export type AdminGallerySummary = {
    imageCount: number;
    totalBytes: number;
    unavailableCount: number;
    metadataPendingCount: number;
    metadataComplete: boolean;
};

export type CloudinaryUsageSummary = {
    plan?: string;
    storageUsage: number;
    storageLimit: number | null;
    storageRemaining: number | null;
    creditsUsage?: number;
    creditsLimit?: number;
    lastUpdated?: string;
};

export type OptimizeGalleryImageOptions = {
    maxWidth?: number;
    maxHeight?: number;
    quality: 'auto:good' | 'auto:best';
};

export type GalleryMutationResult = {
    status: 'deleted' | 'optimized' | 'unchanged' | 'partial';
    oldBytes?: number;
    newBytes?: number;
    publicId?: string;
    oldPublicId?: string;
    newPublicId?: string;
    candidatePublicId?: string;
    galleryRecordsDeleted?: number;
    avatarReferencesCleared?: number;
};
