import api from './api';
import authService from './authService';
import type {
    AdminGalleryAssetsResponse,
    AdminGalleryQuery,
    AdminGallerySummary,
    CloudinaryUsageSummary,
    GalleryMutationResult,
    OptimizeGalleryImageOptions,
} from 'src/types/adminGallery';

export interface GalleryImage {
    _id: string;
    url: string;
    publicId: string;
    type: 'IMAGE' | 'VIDEO';
    personId?: string;
    spouseId?: string;
    description?: string;
    eventDate?: string;
    createdAt: string;
}

export const galleryService = {
    uploadImage: async (formData: FormData): Promise<GalleryImage> => {
        const response = await api.post('/gallery/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    getImagesByPerson: async (personId: string): Promise<GalleryImage[]> => {
        if (!authService.isAuthenticated()) return [];
        const response = await api.get(`/gallery/person/${personId}`);
        return response.data;
    },

    getImagesBySpouse: async (spouseId: string): Promise<GalleryImage[]> => {
        if (!authService.isAuthenticated()) return [];
        const response = await api.get(`/gallery/spouse/${spouseId}`);
        return response.data;
    },

    deleteImage: async (id: string): Promise<void> => {
        await api.delete(`/gallery/${id}`);
    },
    listAdminAssets: async (params: AdminGalleryQuery): Promise<AdminGalleryAssetsResponse> => {
        const response = await api.get('/gallery/admin/assets', {
            params: {
                ...params,
                cursor: params.cursor || undefined,
            },
        });
        return response.data;
    },

    getAdminSummary: async (): Promise<AdminGallerySummary> => {
        const response = await api.get('/gallery/admin/summary');
        return response.data;
    },

    getAdminUsage: async (refresh = false): Promise<CloudinaryUsageSummary> => {
        const response = await api.get('/gallery/admin/usage', {
            params: refresh ? { refresh: true } : undefined,
        });
        return response.data;
    },

    deleteAdminAsset: async (galleryId: string): Promise<GalleryMutationResult> => {
        const response = await api.delete('/gallery/admin/assets/' + galleryId);
        return response.data;
    },

    optimizeAdminAsset: async (
        galleryId: string,
        options: OptimizeGalleryImageOptions,
    ): Promise<GalleryMutationResult> => {
        const response = await api.post('/gallery/admin/assets/' + galleryId + '/optimize', options);
        return response.data;
    },
};

export default galleryService;
