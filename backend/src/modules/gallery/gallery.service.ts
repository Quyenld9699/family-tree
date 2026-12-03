import { BadGatewayException, BadRequestException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types, isValidObjectId } from 'mongoose';
import type { PipelineStage } from 'mongoose';
import { Gallery, GalleryDocument, GalleryType } from './schemas/gallery.schema.js';
import { CloudinaryResource, CloudinaryService, OptimizeImageOptions } from '../cloudinary/cloudinary.service.js';
import { Person, PersonDocument } from '../person/schemas/person.schema.js';
import { AdminGalleryQueryDto } from './dto/admin-gallery-query.dto.js';
import type { OptimizeGalleryImageDto } from './dto/optimize-gallery-image.dto.js';
import type { UploadApiResponse } from 'cloudinary';
import type {} from 'multer';

type GroupedGalleryAsset = {
    _id: string;
    galleryIds: string[];
    url: string;
    bytes?: number;
    format?: string;
    width?: number;
    height?: number;
    folder?: string;
    createdAt?: Date;
    cloudinaryAvailable?: boolean | number;
    descriptions: string[];
    personIds: Array<Types.ObjectId | null>;
    spouseIds: Array<Types.ObjectId | null>;
    hasGalleryLink: number;
    avatarPeople?: Array<{ _id: Types.ObjectId; name: string; avatar?: string }>;
};

type GalleryCursor = {
    sort: 'createdAt' | 'bytes';
    order: 'asc' | 'desc';
    value: string | number;
    publicId: string;
};

type GalleryAdminAsset = {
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
    linkedPeople: Array<{ id: string; name: string; avatar?: string }>;
    linkedSpouseCount: number;
};

const escapeRegex = (value: string) =>
    value
        .split('')
        .map((character) => ('.+?^$|()[]{}\\'.includes(character) ? '\\' + character : character))
        .join('');
const numberOrZero = (value: unknown) => (typeof value === 'number' && Number.isFinite(value) ? value : 0);

@Injectable()
export class GalleryService {
    private readonly logger = new Logger(GalleryService.name);
    private usageCache: { value: Record<string, unknown>; cachedAt: number } | null = null;

    constructor(
        @InjectModel(Gallery.name) private galleryModel: Model<GalleryDocument>,
        @InjectModel(Person.name) private personModel: Model<PersonDocument>,
        private cloudinaryService: CloudinaryService,
    ) {}

    async uploadImage(file: Express.Multer.File, dto: any) {
        const result = await this.cloudinaryService.uploadImage(file);
        if (!('secure_url' in result) || !('public_id' in result)) {
            throw new BadGatewayException('Cloudinary did not return an uploaded image.');
        }

        const cloudinaryResult = result as UploadApiResponse;
        const newImage = new this.galleryModel({
            url: cloudinaryResult.secure_url,
            publicId: cloudinaryResult.public_id,
            type: GalleryType.IMAGE,
            bytes: cloudinaryResult.bytes,
            format: cloudinaryResult.format,
            width: cloudinaryResult.width,
            height: cloudinaryResult.height,
            folder: typeof cloudinaryResult.asset_folder === 'string' ? cloudinaryResult.asset_folder : 'family-tree',
            cloudinaryAvailable: true,
            personId: dto.personId || null,
            spouseId: dto.spouseId || null,
            description: dto.description || '',
            eventDate: dto.eventDate || new Date(),
        });

        const savedImage = await newImage.save();

        if ((dto.setAsAvatar === 'true' || dto.setAsAvatar === true) && dto.personId) {
            await this.personModel.findByIdAndUpdate(dto.personId, { avatar: savedImage.url });
        }

        return savedImage;
    }

    async getImagesByPerson(personId: string) {
        return this.galleryModel.find({ personId }).sort({ createdAt: -1 }).exec();
    }

    async getImagesBySpouse(spouseId: string) {
        return this.galleryModel.find({ spouseId }).sort({ createdAt: -1 }).exec();
    }

    async deleteImage(id: string) {
        const image = await this.galleryModel.findById(id);
        if (image) {
            await this.cloudinaryService.deleteImage(image.publicId);
            await this.galleryModel.findByIdAndDelete(id);
        }
        return { message: 'Deleted successfully' };
    }

    async getAdminAssets(query: AdminGalleryQueryDto) {
        const metadataSynced = await this.refreshMissingMetadata();
        const groupedPipeline = this.groupedImagesPipeline();
        const filterPipeline = this.assetFilterPipeline(query);
        const linkedPipeline = this.linkedFilterPipeline(query);

        const totals = await this.galleryModel
            .aggregate<{
                imageCount: number;
                totalBytes: number;
                unavailableCount: number;
                metadataPendingCount: number;
            }>([
                ...groupedPipeline,
                ...filterPipeline,
                ...linkedPipeline,
                {
                    $group: {
                        _id: null,
                        imageCount: { $sum: 1 },
                        totalBytes: {
                            $sum: {
                                $cond: [
                                    { $eq: ['$cloudinaryAvailable', false] },
                                    0,
                                    { $ifNull: ['$bytes', 0] },
                                ],
                            },
                        },
                        unavailableCount: {
                            $sum: { $cond: [{ $eq: ['$cloudinaryAvailable', false] }, 1, 0] },
                        },
                        metadataPendingCount: {
                            $sum: { $cond: [{ $eq: [{ $ifNull: ['$bytes', null] }, null] }, 1, 0] },
                        },
                    },
                },
            ])
            .exec();

        const cursor = this.decodeCursor(query);
        const sortField = query.sort === 'bytes' ? 'bytes' : 'createdAt';
        const direction = query.order === 'asc' ? 1 : -1;
        const pagePipeline: PipelineStage[] = [
            ...groupedPipeline,
            ...filterPipeline,
            ...linkedPipeline,
            ...(cursor ? [this.cursorMatch(cursor)] : []),
            { $sort: { [sortField]: direction, _id: 1 } },
            { $limit: (query.limit ?? 30) + 1 },
        ];
        const pageRows = await this.galleryModel.aggregate<GroupedGalleryAsset>(pagePipeline).exec();
        const hasNextPage = pageRows.length > (query.limit ?? 30);
        const selectedRows = pageRows.slice(0, query.limit ?? 30);
        const nextCursor =
            hasNextPage && selectedRows.length > 0
                ? this.encodeCursor(selectedRows[selectedRows.length - 1], query)
                : null;

        const avatarUrls = selectedRows.map((item) => item.url).filter(Boolean);
        const personIds = selectedRows.flatMap((item) => item.personIds.filter((id): id is Types.ObjectId => Boolean(id)));
        const linkedPeople =
            personIds.length || avatarUrls.length
                ? await this.personModel
                      .find({
                          $or: [
                              ...(personIds.length ? [{ _id: { $in: personIds } }] : []),
                              ...(avatarUrls.length ? [{ avatar: { $in: avatarUrls } }] : []),
                          ],
                      })
                      .select({ name: 1, avatar: 1 })
                      .lean()
                      .exec()
                : [];

        const items: GalleryAdminAsset[] = selectedRows.map((item) => {
            const ids = new Set(item.personIds.filter(Boolean).map(String));
            const linkedForAsset = linkedPeople.filter(
                (person) => ids.has(String(person._id)) || person.avatar === item.url,
            );
            return {
                publicId: item._id,
                galleryIds: item.galleryIds,
                url: item.url,
                bytes: numberOrZero(item.bytes),
                format: item.format || '',
                width: item.width ?? null,
                height: item.height ?? null,
                folder: item.folder || null,
                createdAt: item.createdAt?.toISOString() || '',
                available: item.cloudinaryAvailable !== false && item.cloudinaryAvailable !== 0,
                linkedPeople: linkedForAsset.map((person) => ({
                    id: String(person._id),
                    name: person.name,
                    avatar: person.avatar,
                })),
                linkedSpouseCount: item.spouseIds.filter(Boolean).length,
            };
        });

        const summary = totals[0] || {
            imageCount: 0,
            totalBytes: 0,
            unavailableCount: 0,
            metadataPendingCount: 0,
        };

        return {
            items,
            nextCursor,
            totalCount: summary.imageCount,
            totalBytes: summary.totalBytes,
            unavailableCount: summary.unavailableCount,
            metadataPendingCount: summary.metadataPendingCount,
            metadataComplete: metadataSynced && summary.metadataPendingCount === 0,
        };
    }

    async getAdminSummary() {
        const metadataSynced = await this.refreshMissingMetadata();
        const rows = await this.galleryModel
            .aggregate<{
                imageCount: number;
                totalBytes: number;
                unavailableCount: number;
                metadataPendingCount: number;
            }>([
                ...this.groupedImagesPipeline(),
                {
                    $group: {
                        _id: null,
                        imageCount: { $sum: 1 },
                        totalBytes: {
                            $sum: {
                                $cond: [
                                    { $eq: ['$cloudinaryAvailable', false] },
                                    0,
                                    { $ifNull: ['$bytes', 0] },
                                ],
                            },
                        },
                        unavailableCount: {
                            $sum: { $cond: [{ $eq: ['$cloudinaryAvailable', false] }, 1, 0] },
                        },
                        metadataPendingCount: {
                            $sum: { $cond: [{ $eq: [{ $ifNull: ['$bytes', null] }, null] }, 1, 0] },
                        },
                    },
                },
            ])
            .exec();

        const summary = rows[0] || { imageCount: 0, totalBytes: 0, unavailableCount: 0, metadataPendingCount: 0 };
        return {
            ...summary,
            metadataComplete: metadataSynced && summary.metadataPendingCount === 0,
        };
    }

    async getAdminUsage(refresh = false) {
        if (!refresh && this.usageCache && Date.now() - this.usageCache.cachedAt < 5 * 60 * 1000) {
            return this.usageCache.value;
        }

        try {
            const usage = await this.cloudinaryService.getUsage();
            const storage = usage.storage as Record<string, unknown> | undefined;
            const credits = usage.credits as Record<string, unknown> | undefined;
            const storageUsage = numberOrZero(storage?.usage);
            const storageLimit = typeof storage?.limit === 'number' ? storage.limit : null;
            const response = {
                plan: typeof usage.plan === 'string' ? usage.plan : undefined,
                storageUsage,
                storageLimit,
                storageRemaining: storageLimit === null ? null : Math.max(0, storageLimit - storageUsage),
                creditsUsage: typeof credits?.usage === 'number' ? credits.usage : undefined,
                creditsLimit: typeof credits?.limit === 'number' ? credits.limit : undefined,
                lastUpdated:
                    typeof usage.last_updated === 'string'
                        ? usage.last_updated
                        : typeof usage.date_requested === 'string'
                          ? usage.date_requested
                          : undefined,
            };
            this.usageCache = { value: response, cachedAt: Date.now() };
            return response;
        } catch (error) {
            this.logger.error('Cloudinary Usage API request failed', error instanceof Error ? error.stack : undefined);
            throw new BadGatewayException('Unable to retrieve Cloudinary storage usage right now.');
        }
    }

    async deleteAdminAsset(id: string) {
        if (!isValidObjectId(id)) throw new BadRequestException('Invalid Gallery image ID.');

        const image = await this.galleryModel.findById(id).lean().exec();
        if (!image || image.type !== GalleryType.IMAGE) throw new NotFoundException('Gallery image not found.');

        const records = await this.galleryModel.find({ publicId: image.publicId, type: GalleryType.IMAGE }).lean().exec();
        const oldUrls = Array.from(new Set([image.url, ...records.map((record) => record.url)].filter(Boolean)));
        try {
            const cloudinaryResult = await this.cloudinaryService.deleteImage(image.publicId);
            if (cloudinaryResult?.result !== 'ok' && cloudinaryResult?.result !== 'not found') {
                throw new Error('Cloudinary did not confirm image deletion.');
            }
        } catch (error) {
            if ((error as { http_code?: number })?.http_code !== 404) {
                this.logger.error('Cloudinary delete failed for Gallery asset ' + image.publicId);
                throw new BadGatewayException('Cloudinary could not delete this image. Gallery metadata was kept.');
            }
        }

        let galleryRecordsDeleted = 0;
        let avatarReferencesCleared = 0;
        try {
            const galleryCleanup = await this.galleryModel.deleteMany({ publicId: image.publicId, type: GalleryType.IMAGE });
            galleryRecordsDeleted = galleryCleanup.deletedCount;
            const avatarCleanup = await this.personModel.updateMany(
                { avatar: { $in: oldUrls } },
                { $unset: { avatar: 1 } },
            );
            avatarReferencesCleared = avatarCleanup.modifiedCount;
            return {
                status: 'deleted',
                publicId: image.publicId,
                galleryRecordsDeleted,
                avatarReferencesCleared,
            };
        } catch (error) {
            this.logger.error('Mongo cleanup failed after Cloudinary delete for ' + image.publicId, error instanceof Error ? error.stack : undefined);
            return {
                status: 'partial',
                cloudinaryDeleted: true,
                publicId: image.publicId,
                galleryRecordsDeleted,
                avatarReferencesCleared,
            };
        }
    }

    async optimizeAdminAsset(id: string, options: OptimizeGalleryImageDto) {
        if (!isValidObjectId(id)) throw new BadRequestException('Invalid Gallery image ID.');
        if (
            (options.maxWidth !== undefined && (options.maxWidth < 1 || options.maxWidth > 6000)) ||
            (options.maxHeight !== undefined && (options.maxHeight < 1 || options.maxHeight > 6000)) ||
            !['auto:good', 'auto:best'].includes(options.quality)
        ) {
            throw new BadRequestException('Image dimensions must be between 1 and 6000 pixels.');
        }

        const image = await this.galleryModel.findById(id).lean().exec();
        if (!image || image.type !== GalleryType.IMAGE) throw new NotFoundException('Gallery image not found.');

        const [source] = await this.cloudinaryService.getResourcesByPublicIds([image.publicId]);
        if (!source) {
            await this.galleryModel.updateMany({ publicId: image.publicId }, { $set: { cloudinaryAvailable: false } });
            throw new NotFoundException('The Cloudinary image no longer exists.');
        }

        const optimizeOptions: OptimizeImageOptions = {
            maxWidth: options.maxWidth,
            maxHeight: options.maxHeight,
            quality: options.quality || 'auto:good',
        };
        const candidate = await this.cloudinaryService.createWebpCandidate(source, optimizeOptions);
        const oldBytes = numberOrZero(source.bytes);
        const newBytes = numberOrZero(candidate.bytes);

        if (newBytes >= oldBytes) {
            try {
                await this.cloudinaryService.deleteImage(candidate.public_id);
                return { status: 'unchanged', oldBytes, newBytes, oldPublicId: source.public_id };
            } catch {
                return {
                    status: 'partial',
                    oldBytes,
                    newBytes,
                    oldPublicId: source.public_id,
                    candidatePublicId: candidate.public_id,
                };
            }
        }

        const oldRecords = await this.galleryModel.find({ publicId: source.public_id, type: GalleryType.IMAGE }).lean().exec();
        const oldUrls = Array.from(new Set([image.url, ...oldRecords.map((record) => record.url)].filter(Boolean)));
        const people = await this.personModel.find({ avatar: { $in: oldUrls } }).select({ avatar: 1 }).lean().exec();

        const previousGalleryValues = oldRecords.map((record) => ({
            updateOne: {
                filter: { _id: record._id },
                update: {
                    $set: {
                        url: record.url,
                        publicId: record.publicId,
                        bytes: record.bytes,
                        format: record.format,
                        width: record.width,
                        height: record.height,
                        folder: record.folder,
                        cloudinaryAvailable: record.cloudinaryAvailable,
                    },
                },
            },
        }));
        const previousPersonValues = people.map((person) => ({
            updateOne: {
                filter: { _id: person._id },
                update: { $set: { avatar: person.avatar } },
            },
        }));

        try {
            await this.galleryModel.updateMany(
                { publicId: source.public_id, type: GalleryType.IMAGE },
                {
                    $set: {
                        url: candidate.secure_url,
                        publicId: candidate.public_id,
                        bytes: candidate.bytes,
                        format: candidate.format,
                        width: candidate.width,
                        height: candidate.height,
                        folder: typeof candidate.asset_folder === 'string' ? candidate.asset_folder : image.folder,
                        cloudinaryAvailable: true,
                    },
                },
            );
            if (people.length) {
                await this.personModel.updateMany(
                    { _id: { $in: people.map((person) => person._id) } },
                    { $set: { avatar: candidate.secure_url } },
                );
            }
        } catch (error) {
            try {
                if (previousGalleryValues.length) await this.galleryModel.bulkWrite(previousGalleryValues);
                if (previousPersonValues.length) await this.personModel.bulkWrite(previousPersonValues);
            } catch (rollbackError) {
                this.logger.error(
                    'Gallery optimize rollback failed for ' + source.public_id,
                    rollbackError instanceof Error ? rollbackError.stack : undefined,
                );
            }
            try {
                await this.cloudinaryService.deleteImage(candidate.public_id);
            } catch (cleanupError) {
                this.logger.error(
                    'Orphaned WebP candidate ' + candidate.public_id,
                    cleanupError instanceof Error ? cleanupError.stack : undefined,
                );
            }
            throw new BadGatewayException('Image replacement was not saved. The previous Cloudinary image was kept.');
        }

        try {
            const deletion = await this.cloudinaryService.deleteImage(source.public_id);
            if (deletion?.result !== 'ok' && deletion?.result !== 'not found') {
                throw new Error('Cloudinary did not confirm deletion of the old image.');
            }
            return {
                status: 'optimized',
                oldBytes,
                newBytes,
                oldPublicId: source.public_id,
                newPublicId: candidate.public_id,
            };
        } catch (error) {
            this.logger.error('Old Cloudinary asset cleanup failed for ' + source.public_id, error instanceof Error ? error.stack : undefined);
            return {
                status: 'partial',
                oldBytes,
                newBytes,
                oldPublicId: source.public_id,
                newPublicId: candidate.public_id,
            };
        }
    }

    private async refreshMissingMetadata(): Promise<boolean> {
        const missing = await this.galleryModel
            .find({
                type: GalleryType.IMAGE,
                cloudinaryAvailable: { $ne: false },
                $or: [
                    { bytes: { $exists: false } },
                    { format: { $exists: false } },
                    { width: { $exists: false } },
                    { height: { $exists: false } },
                ],
            })
            .select({ publicId: 1 })
            .lean()
            .exec();
        const publicIds = Array.from(new Set(missing.map((image) => image.publicId)));
        if (!publicIds.length) return true;

        try {
            const resources = await this.cloudinaryService.getResourcesByPublicIds(publicIds);
            const resourceById = new Map(resources.map((resource) => [resource.public_id, resource]));
            const updates = Array.from(resourceById.values()).map((resource) => ({
                updateMany: {
                    filter: { publicId: resource.public_id, type: GalleryType.IMAGE },
                    update: {
                        $set: {
                            bytes: resource.bytes,
                            format: resource.format,
                            width: resource.width,
                            height: resource.height,
                            folder: resource.asset_folder || '',
                            cloudinaryAvailable: true,
                        },
                    },
                },
            }));
            if (updates.length) await this.galleryModel.bulkWrite(updates, { ordered: false });

            const absentIds = publicIds.filter((publicId) => !resourceById.has(publicId));
            if (absentIds.length) {
                await this.galleryModel.updateMany(
                    { publicId: { $in: absentIds }, type: GalleryType.IMAGE },
                    { $set: { bytes: 0, cloudinaryAvailable: false } },
                );
            }
            return true;
        } catch (error) {
            this.logger.warn(
                'Unable to synchronize legacy Gallery image metadata: ' +
                    (error instanceof Error ? error.message : 'unknown error'),
            );
            return false;
        }
    }

    private groupedImagesPipeline(): PipelineStage[] {
        return [
            { $match: { type: GalleryType.IMAGE } },
            {
                $group: {
                    _id: '$publicId',
                    galleryIds: { $addToSet: { $toString: '$_id' } },
                    url: { $first: '$url' },
                    bytes: { $max: '$bytes' },
                    format: { $first: '$format' },
                    width: { $first: '$width' },
                    height: { $first: '$height' },
                    folder: { $first: '$folder' },
                    createdAt: { $max: '$createdAt' },
                    cloudinaryAvailable: {
                        $min: { $cond: [{ $eq: ['$cloudinaryAvailable', false] }, false, true] },
                    },
                    descriptions: { $addToSet: '$description' },
                    personIds: { $addToSet: '$personId' },
                    spouseIds: { $addToSet: '$spouseId' },
                    hasGalleryLink: {
                        $max: {
                            $cond: [
                                {
                                    $or: [
                                        { $ne: [{ $ifNull: ['$personId', null] }, null] },
                                        { $ne: [{ $ifNull: ['$spouseId', null] }, null] },
                                    ],
                                },
                                1,
                                0,
                            ],
                        },
                    },
                },
            },
        ];
    }

    private assetFilterPipeline(query: AdminGalleryQueryDto): PipelineStage[] {
        const conditions: Record<string, unknown> = {};
        if (query.q?.trim()) {
            const search = new RegExp(escapeRegex(query.q.trim()), 'i');
            conditions.$or = [{ _id: search }, { descriptions: search }];
        }
        if (query.folder?.trim()) {
            conditions.folder = new RegExp('^' + escapeRegex(query.folder.trim()), 'i');
        }
        return Object.keys(conditions).length ? [{ $match: conditions }] : [];
    }

    private linkedFilterPipeline(query: AdminGalleryQueryDto): PipelineStage[] {
        if (query.linked === 'all') return [];
        return [
            {
                $lookup: {
                    from: this.personModel.collection.name,
                    localField: 'url',
                    foreignField: 'avatar',
                    as: 'avatarPeople',
                },
            },
            {
                $addFields: {
                    hasLinkedPerson: {
                        $or: [{ $eq: ['$hasGalleryLink', 1] }, { $gt: [{ $size: '$avatarPeople' }, 0] }],
                    },
                },
            },
            { $match: { hasLinkedPerson: query.linked === 'linked' } },
        ];
    }

    private decodeCursor(query: AdminGalleryQueryDto): GalleryCursor | null {
        if (!query.cursor) return null;
        try {
            const decoded = JSON.parse(Buffer.from(query.cursor, 'base64url').toString('utf8')) as GalleryCursor;
            if (
                !decoded ||
                decoded.sort !== query.sort ||
                decoded.order !== query.order ||
                typeof decoded.publicId !== 'string' ||
                (decoded.sort === 'bytes' && typeof decoded.value !== 'number') ||
                (decoded.sort === 'createdAt' && typeof decoded.value !== 'string')
            ) {
                throw new Error('Invalid cursor fields.');
            }
            return decoded;
        } catch {
            throw new BadRequestException('Invalid gallery page cursor.');
        }
    }

    private cursorMatch(cursor: GalleryCursor): PipelineStage {
        const field = cursor.sort === 'bytes' ? 'bytes' : 'createdAt';
        const value =
            cursor.sort === 'createdAt' && typeof cursor.value === 'string'
                ? new Date(cursor.value)
                : cursor.value;
        const operator = cursor.order === 'asc' ? '$gt' : '$lt';
        return {
            $match: {
                $or: [
                    { [field]: { [operator]: value } },
                    { [field]: value, _id: { $gt: cursor.publicId } },
                ],
            },
        };
    }

    private encodeCursor(asset: GroupedGalleryAsset, query: AdminGalleryQueryDto): string {
        const value =
            query.sort === 'bytes'
                ? numberOrZero(asset.bytes)
                : (asset.createdAt || new Date(0)).toISOString();
        return Buffer.from(
            JSON.stringify({
                sort: query.sort,
                order: query.order,
                value,
                publicId: asset._id,
            } satisfies GalleryCursor),
            'utf8',
        ).toString('base64url');
    }
}

