import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { UploadApiResponse, UploadApiErrorResponse, v2 as cloudinary } from 'cloudinary';
import type {} from 'multer';
import toStream from 'streamifier';

export type CloudinaryResource = {
    public_id: string;
    secure_url: string;
    bytes: number;
    format: string;
    width?: number;
    height?: number;
    asset_folder?: string;
    created_at?: string;
    resource_type?: string;
    type?: string;
};

export type CloudinaryUsage = Record<string, unknown>;

export type OptimizeImageOptions = {
    maxWidth?: number;
    maxHeight?: number;
    quality: 'auto:good' | 'auto:best';
};

@Injectable()
export class CloudinaryService {
    async uploadImage(file: Express.Multer.File): Promise<UploadApiResponse | UploadApiErrorResponse> {
        return new Promise((resolve, reject) => {
            const upload = cloudinary.uploader.upload_stream(
                { folder: 'family-tree' }, // Folder name in Cloudinary
                (error, result) => {
                    if (error) return reject(error);
                    resolve(result);
                },
            );
            toStream.createReadStream(file.buffer).pipe(upload);
        });
    }

    async deleteImage(publicId: string): Promise<any> {
        return cloudinary.uploader.destroy(publicId);
    }

    async getResourcesByPublicIds(publicIds: string[]): Promise<CloudinaryResource[]> {
        const resources: CloudinaryResource[] = [];
        for (let index = 0; index < publicIds.length; index += 100) {
            const batch = publicIds.slice(index, index + 100);
            const response = await cloudinary.api.resources_by_ids(batch, {
                resource_type: 'image',
                type: 'upload',
            });
            resources.push(...(response.resources as CloudinaryResource[]));
        }
        return resources;
    }

    async getUsage(): Promise<CloudinaryUsage> {
        return cloudinary.api.usage();
    }

    async createWebpCandidate(source: CloudinaryResource, options: OptimizeImageOptions): Promise<UploadApiResponse> {
        const folder = source.asset_folder || 'family-tree';
        const filename = source.public_id.split('/').pop() || 'image';
        const candidatePublicId = filename + '-webp-' + randomUUID();
        const transformation: Record<string, string | number>[] = [
            { quality: options.quality, fetch_format: 'webp' },
        ];
        if (options.maxWidth || options.maxHeight) {
            transformation.unshift({
                crop: 'limit',
                ...(options.maxWidth ? { width: options.maxWidth } : {}),
                ...(options.maxHeight ? { height: options.maxHeight } : {}),
            });
        }

        const transformedUrl = cloudinary.url(source.public_id, {
            secure: true,
            resource_type: 'image',
            type: 'upload',
            transformation,
        });

        const result = await cloudinary.uploader.upload(transformedUrl, {
            folder,
            public_id: candidatePublicId,
            resource_type: 'image',
            format: 'webp',
            overwrite: false,
        });

        return result;
    }
}
