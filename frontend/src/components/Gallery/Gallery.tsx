'use client';

import React, { useState, useRef } from 'react';
import galleryService, { GalleryImage } from 'src/services/galleryService';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import DateInput from '../DateInput/DateInput';
import { formatDateDdMmYyyy } from 'src/utils/dateUtils';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import { Checkbox } from 'src/components/ui/checkbox';
import { LoaderCircle, Plus, X } from 'lucide-react';

interface GalleryProps {
    personId?: string;
    spouseId?: string;
    onAvatarUpdate?: (url: string) => void; // Callback when avatar is updated
}

export default function Gallery({ personId, spouseId, onAvatarUpdate }: GalleryProps) {
    const { isAdmin, isEditor } = useAuth();
    const queryClient = useQueryClient();
    const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [description, setDescription] = useState('');
    const [eventDate, setEventDate] = useState('');
    const [setAsAvatar, setSetAsAvatar] = useState(false);
    const [showUploadModal, setShowUploadModal] = useState(false);

    // Query for images
    const { data: images = [], isLoading } = useQuery({
        queryKey: ['gallery', personId || spouseId],
        queryFn: async () => {
            if (personId) return galleryService.getImagesByPerson(personId);
            if (spouseId) return galleryService.getImagesBySpouse(spouseId);
            return [];
        },
        enabled: !!personId || !!spouseId,
        staleTime: 5 * 60 * 1000,
    });

    // Mutation for upload
    const uploadMutation = useMutation({
        mutationFn: (formData: FormData) => galleryService.uploadImage(formData),
        onSuccess: (newImage) => {
            queryClient.invalidateQueries({ queryKey: ['gallery', personId || spouseId] });
            toast.success('Upload ảnh thành công!');

            // Reset form
            setDescription('');
            setEventDate('');
            setSetAsAvatar(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
            setShowUploadModal(false);

            // Notify parent if avatar updated
            if (setAsAvatar && personId && onAvatarUpdate) {
                onAvatarUpdate(newImage.url);
            }
        },
        onError: (error) => {
            console.error('Failed to upload image:', error);
            toast.error('Upload failed');
        },
    });

    // Mutation for delete
    const deleteMutation = useMutation({
        mutationFn: (id: string) => galleryService.deleteImage(id),
        onSuccess: (_, id) => {
            queryClient.invalidateQueries({ queryKey: ['gallery', personId || spouseId] });
            toast.success('Xóa ảnh thành công!');
            if (selectedImage?._id === id) setSelectedImage(null);
        },
        onError: (error) => {
            console.error('Failed to delete image:', error);
            toast.error('Delete failed');
        },
    });

    const handleUploadSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!fileInputRef.current?.files?.[0]) {
            toast.warning('Vui lòng chọn ảnh');
            return;
        }

        const file = fileInputRef.current.files[0];
        const formData = new FormData();
        formData.append('file', file);
        if (personId) formData.append('personId', personId);
        if (spouseId) formData.append('spouseId', spouseId);
        if (description) formData.append('description', description);
        if (eventDate) formData.append('eventDate', eventDate);
        if (setAsAvatar && personId) formData.append('setAsAvatar', 'true');

        uploadMutation.mutate(formData);
    };

    const handleDelete = (id: string) => {
        if (!confirm('Bạn có chắc chắn muốn xóa ảnh này?')) return;
        deleteMutation.mutate(id);
    };

    return (
        <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4">Thư viện ảnh</h3>

            {/* Image Grid */}
            {isLoading ? (
                <div className="text-center py-4">Đang tải ảnh...</div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {/* Add Button Tile */}
                    {(isAdmin || isEditor) && (
                        <div
                            onClick={() => setShowUploadModal(true)}
                            className="group flex aspect-square cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted transition-colors hover:bg-accent hover:border-primary"
                        >
                            <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                                <Plus className="size-6 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                            </div>
                            <span className="text-sm text-muted-foreground font-medium group-hover:text-primary">Thêm ảnh</span>
                        </div>
                    )}

                    {/* Images */}
                    {images.map((img) => (
                        <div key={img._id} className="group relative aspect-square overflow-hidden rounded-lg border border-border bg-muted">
                            <img
                                src={img.url}
                                alt={img.description || 'Gallery image'}
                                className="h-full w-full cursor-pointer object-cover transition-transform duration-300 group-hover:scale-105"
                                onClick={() => setSelectedImage(img)}
                            />
                            <div className="pointer-events-none absolute inset-0 bg-black/0 transition-opacity group-hover:bg-black/20" />
                            {(isAdmin || isEditor) && (
                                <Button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDelete(img._id);
                                    }}
                                    variant="destructive"
                                    size="icon-sm"
                                    className="absolute right-2 top-2 opacity-0 group-hover:opacity-100"
                                    title="Xóa ảnh"
                                    aria-label="Xóa ảnh"
                                >
                                    <X className="size-4" aria-hidden="true" />
                                </Button>
                            )}
                            {img.description && <div className="absolute bottom-0 left-0 right-0 truncate bg-black/50 p-2 text-xs text-white">{img.description}</div>}
                        </div>
                    ))}
                </div>
            )}

            {/* Upload Modal */}
            {showUploadModal && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-md rounded-lg border border-border bg-background p-6 text-foreground shadow-lg">
                        <h3 className="text-lg font-semibold mb-4">Tải ảnh lên</h3>
                        <form onSubmit={handleUploadSubmit}>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-1">Chọn ảnh</label>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        accept="image/*"
                                        className="w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/15"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-1">Mô tả</label>
                                    <Input
                                        type="text"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        className="w-full border rounded px-3 py-2 text-sm"
                                        placeholder="Nhập mô tả ảnh..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-1">Ngày sự kiện</label>
                                    <DateInput value={eventDate} onChange={setEventDate} className="w-full border rounded px-3 py-2 text-sm" />
                                </div>
                                {personId && (
                                    <div className="flex items-center">
                                        <Checkbox id="modalSetAsAvatar" checked={setAsAvatar} onCheckedChange={setSetAsAvatar} className="mr-2" />
                                        <label htmlFor="modalSetAsAvatar" className="text-sm text-foreground">
                                            Đặt làm ảnh đại diện
                                        </label>
                                    </div>
                                )}
                            </div>
                            <div className="mt-6 flex justify-end gap-3">
                                <Button type="button" onClick={() => setShowUploadModal(false)} variant="outline">
                                    Hủy
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={uploadMutation.isPending}
                                    className="gap-2"
                                >
                                    {uploadMutation.isPending && (
                                        <LoaderCircle className="size-4 animate-spin text-primary-foreground" aria-hidden="true" />
                                    )}
                                    {uploadMutation.isPending ? 'Đang tải lên...' : 'Tải lên'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Lightbox Modal */}
            {selectedImage && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4" onClick={() => setSelectedImage(null)}>
                    <div className="relative flex max-h-full w-full max-w-4xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
                        <img src={selectedImage.url} alt={selectedImage.description} className="max-h-[80vh] max-w-full rounded-lg object-contain shadow-2xl" />
                        <div className="mt-4 text-white text-center">
                            <p className="text-lg font-medium">{selectedImage.description}</p>
                            <p className="text-sm text-muted-foreground">{formatDateDdMmYyyy(selectedImage.eventDate)}</p>
                        </div>
                        <Button variant="secondary" size="icon-lg" className="absolute right-0 top-[-40px]" onClick={() => setSelectedImage(null)} aria-label="Đóng ảnh">
                            <X className="size-8" aria-hidden="true" />
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
