'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import Modal from '../Modal/Modal';
import DateInput from '../DateInput/DateInput';
import { Input } from 'src/components/ui/input';
import { Textarea } from 'src/components/ui/textarea';
import { Checkbox } from 'src/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from 'src/components/ui/select';
import Gallery from '../Gallery/Gallery';
import { Person } from 'src/services/personService';
import personService from 'src/services/personService';
import galleryService from 'src/services/galleryService';
import spouseService, { SpouseWithDetails } from 'src/services/spouseService';
import parentChildService, { ParentChildWithDetails } from 'src/services/parentChildService';
import { getGenderText, Gender } from 'src/utils/genderUtils';
import { Avatar_Male, Avatar_Female } from 'src/constants/imagePaths';
import { toVietnameseLunarDate } from 'src/utils/lunarDateUtils';
import { formatDateDdMmYyyy } from 'src/utils/dateUtils';
import { useAuth } from '../../context/AuthContext';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { Button } from 'src/components/ui/button';
import { Camera, CirclePlus, ContactRound, Pencil, Trash2, X } from 'lucide-react';
import DeceasedHalo from 'src/components/DeceasedHalo/DeceasedHalo';

interface PersonDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    person: Person | null;
    onAddSpouse: (person: Person) => void;
    onAddChild: (spouseId: string) => void;
    onUpdate?: () => void; // Callback after edit/delete
}

export default function PersonDetailModal({ isOpen, onClose, person, onAddSpouse, onAddChild, onUpdate }: PersonDetailModalProps) {
    const { isAdmin, isEditor } = useAuth();
    const queryClient = useQueryClient();

    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState<Partial<Person>>({});
    const avatarInputRef = useRef<HTMLInputElement>(null);
    const [uploadingAvatar, setUploadingAvatar] = useState(false);

    // Reuse the complete family datasets already fetched by the workspace pages.
    // This avoids one request per spouse/parent/child when opening a profile.
    const { data: allPersons = [], isLoading: loadingPersons } = useQuery({
        queryKey: ['persons'],
        queryFn: personService.getAllPersons,
        enabled: isOpen && !!person?._id,
        staleTime: 5 * 60 * 1000,
    });
    const { data: allSpouses = [], isLoading: loadingAllSpouses } = useQuery({
        queryKey: ['spouses'],
        queryFn: spouseService.getAllSpouses,
        enabled: isOpen && !!person?._id,
        staleTime: 5 * 60 * 1000,
    });
    const { data: allParentChilds = [], isLoading: loadingAllParentChilds } = useQuery({
        queryKey: ['parentChilds'],
        queryFn: parentChildService.getAllParentChildRelationships,
        enabled: isOpen && !!person?._id,
        staleTime: 5 * 60 * 1000,
    });

    const personById = useMemo(() => new Map<string, Person>(allPersons.flatMap((item) => (item._id ? [[item._id, item] as const] : []))), [allPersons]);
    const spouseById = useMemo(() => new Map<string, SpouseWithDetails>(allSpouses.flatMap((item) => (item._id ? [[item._id, item] as const] : []))), [allSpouses]);
    const resolveSpouse = useCallback((spouse: SpouseWithDetails): SpouseWithDetails => ({
        ...spouse,
        husband: typeof spouse.husband === 'string' ? personById.get(spouse.husband) ?? spouse.husband : spouse.husband,
        wife: typeof spouse.wife === 'string' ? personById.get(spouse.wife) ?? spouse.wife : spouse.wife,
    }), [personById]);
    const spouses = useMemo(
        () => allSpouses.filter((spouse) => [spouse.husband, spouse.wife].some((member) => (typeof member === 'string' ? member : member?._id) === person?._id)).map(resolveSpouse),
        [allSpouses, person?._id, resolveSpouse],
    );
    const parents = useMemo(
        () => allParentChilds
            .filter((relation) => (typeof relation.child === 'string' ? relation.child : relation.child?._id) === person?._id)
            .map((relation) => {
                const parentSpouse = typeof relation.parent === 'string' ? spouseById.get(relation.parent) : relation.parent;
                return { ...relation, parent: parentSpouse ? resolveSpouse(parentSpouse) : relation.parent };
            }),
        [allParentChilds, person?._id, resolveSpouse, spouseById],
    );
    const children = useMemo(() => {
        const bySpouse: Record<string, ParentChildWithDetails[]> = {};
        const spouseIds = new Set(spouses.flatMap((spouse) => (spouse._id ? [spouse._id] : [])));
        for (const relation of allParentChilds) {
            const spouseId = typeof relation.parent === 'string' ? relation.parent : relation.parent?._id;
            if (!spouseId || !spouseIds.has(spouseId)) continue;
            bySpouse[spouseId] ??= [];
            bySpouse[spouseId].push({
                ...relation,
                child: typeof relation.child === 'string' ? personById.get(relation.child) ?? relation.child : relation.child,
            });
        }
        return bySpouse;
    }, [allParentChilds, personById, spouses]);
    const loadingSpouses = loadingAllSpouses || loadingPersons;
    const loadingParents = loadingAllParentChilds || loadingAllSpouses || loadingPersons;

    // Mutations
    const updatePersonMutation = useMutation({
        mutationFn: (data: Partial<Person>) => personService.updatePerson(person!._id!, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['persons'] });
            queryClient.invalidateQueries({ queryKey: ['person', person?._id] });
            toast.success('Cập nhật thành công!');
            setIsEditing(false);
            if (onUpdate) onUpdate();
            onClose();
        },
        onError: (error: any) => {
            console.error('Failed to update person:', error);
            toast.error(error.response?.data?.message || 'Có lỗi xảy ra khi cập nhật!');
        },
    });

    const deletePersonMutation = useMutation({
        mutationFn: (id: string) => personService.deletePerson(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['persons'] });
            toast.success('Xóa thành công!');
            if (onUpdate) onUpdate();
            onClose();
        },
        onError: (error: any) => {
            console.error('Failed to delete person:', error);
            toast.error(error.response?.data?.message || 'Có lỗi xảy ra khi xóa!');
        },
    });

    const deleteSpouseMutation = useMutation({
        mutationFn: (id: string) => spouseService.deleteSpouse(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['spouses'] });
            queryClient.invalidateQueries({ queryKey: ['parentChilds'] });
            toast.success('Xóa quan hệ vợ chồng thành công!');
            if (onUpdate) onUpdate();
        },
        onError: (error) => {
            console.error('Failed to delete spouse:', error);
            toast.error('Xóa thất bại');
        },
    });

    const deleteChildMutation = useMutation({
        mutationFn: (id: string) => parentChildService.deleteParentChild(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['parentChilds'] });
            toast.success('Xóa quan hệ con cái thành công!');
            if (onUpdate) onUpdate();
        },
        onError: (error) => {
            console.error('Failed to delete child:', error);
            toast.error('Xóa thất bại');
        },
    });

    const loading =
        loadingSpouses ||
        loadingParents ||
        updatePersonMutation.isPending ||
        deletePersonMutation.isPending ||
        deleteSpouseMutation.isPending ||
        deleteChildMutation.isPending;

    useEffect(() => {
        if (isOpen && person?._id) {
            setIsEditing(false);
            setEditForm({
                name: person.name,
                gender: person.gender,
                cccd: person.cccd,
                birth: person.birth,
                death: person.death,
                isDead: person.isDead,
                address: person.address,
                desc: person.desc,
            });
        }
    }, [isOpen, person]);

    if (!person) return null;

    const getSpouseName = (spouse: SpouseWithDetails) => {
        // Xác định ID của husband và wife
        const husbandId = typeof spouse.husband === 'string' ? spouse.husband : spouse.husband?._id;
        const wifeId = typeof spouse.wife === 'string' ? spouse.wife : spouse.wife?._id;

        // Xác định người nào là spouse (không phải person hiện tại)
        const spouseId = husbandId === person._id ? wifeId : husbandId;

        // Lấy thông tin spouse
        if (!spouseId) return 'Unknown';

        // Check if spouse data is already populated as object
        if (husbandId === person._id) {
            // Current person is husband, so spouse is wife
            if (typeof spouse.wife !== 'string' && spouse.wife?.name) {
                return spouse.wife.name;
            }
        } else {
            // Current person is wife (or other), so spouse is husband
            if (typeof spouse.husband !== 'string' && spouse.husband?.name) {
                return spouse.husband.name;
            }
        }

        // If not populated, look up the spouse in the shared people dataset.
        const spousePerson = personById.get(spouseId);
        return spousePerson?.name || 'Unknown';
    };

    const handleAvatarClick = () => {
        avatarInputRef.current?.click();
    };

    const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0] && person?._id) {
            const file = e.target.files[0];
            setUploadingAvatar(true);
            try {
                const formData = new FormData();
                formData.append('file', file);
                formData.append('personId', person._id);
                formData.append('setAsAvatar', 'true');
                formData.append('description', 'Ảnh đại diện');

                await galleryService.uploadImage(formData);
                if (onUpdate) onUpdate();
                toast.success('Cập nhật ảnh đại diện thành công!');
            } catch (error) {
                console.error('Failed to upload avatar:', error);
                toast.error('Upload avatar thất bại');
            } finally {
                setUploadingAvatar(false);
            }
        }
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setEditForm({
            name: person?.name,
            gender: person?.gender,
            cccd: person?.cccd,
            birth: person?.birth,
            death: person?.death,
            isDead: person?.isDead,
            address: person?.address,
            desc: person?.desc,
        });
    };

    const handleSaveEdit = () => {
        if (!person?._id) return;
        updatePersonMutation.mutate(editForm);
    };

    const handleDelete = () => {
        if (!person?._id) return;

        const confirmed = confirm(`Bạn có chắc chắn muốn xóa ${person.name}?\n\nLưu ý: Tất cả các mối quan hệ (vợ/chồng, con cái) liên quan đến người này cũng sẽ bị xóa.`);
        if (!confirmed) return;

        deletePersonMutation.mutate(person._id);
    };

    const handleDeleteSpouse = (spouseId: string) => {
        if (!confirm('Bạn có chắc chắn muốn xóa mối quan hệ vợ chồng này? Tất cả con cái chung cũng sẽ bị mất liên kết cha mẹ.')) return;
        deleteSpouseMutation.mutate(spouseId);
    };

    const handleDeleteChild = (childId: string) => {
        if (!confirm('Bạn có chắc chắn muốn xóa mối quan hệ cha mẹ - con cái này?')) return;
        deleteChildMutation.mutate(childId);
    };

    const getAgeAtDeath = () => {
        if (person.isDead && person.birth && person.death) {
            const birth = new Date(person.birth);
            const death = new Date(person.death);
            let age = death.getFullYear() - birth.getFullYear();
            const m = death.getMonth() - birth.getMonth();
            if (m < 0 || (m === 0 && death.getDate() < birth.getDate())) {
                age--;
            }
            return age;
        }
        return null;
    };

    const ageAtDeath = getAgeAtDeath();
    const deathLunarDate = person.death ? toVietnameseLunarDate(new Date(person.death)) : null;
    const fallbackAvatar = person.gender === Gender.MALE ? Avatar_Male : Avatar_Female;
    const avatarSrc = person.avatar?.trim() || fallbackAvatar;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Thông tin: ${person.name}`}>
            <div className="space-y-7">
                {/* Personal Information */}
                <section className="space-y-4">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="clay-section-title mb-0">Thông tin cá nhân</h3>
                        {!isEditing && (isAdmin || isEditor) && (
                            <div className="flex gap-2">
                                <Button onClick={handleEdit} variant="outline" size="sm">
                                    <Pencil className="size-3.5" aria-hidden="true" />
                                    Sửa
                                </Button>
                                <Button
                                    onClick={handleDelete}
                                    disabled={loading}
                                    variant="destructive"
                                    size="sm"
                                >
                                    <Trash2 className="size-4" aria-hidden="true" />
                                    Xóa
                                </Button>
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 md:gap-6 mt-4">
                        {/* Avatar Column */}
                        <div className="flex-shrink-0 flex flex-row md:flex-col items-center gap-4 md:gap-3 md:space-y-3">
                            <div className="relative group">
                                <img
                                    src={avatarSrc}
                                    alt={person.name}
                                    className={`w-20 h-20 md:w-36 md:h-36 rounded-full object-cover cursor-pointer group-hover:opacity-90 transition-all ${person.isDead ? 'grayscale opacity-80' : ''}`}
                                    style={{ border: `3px solid ${person.gender === Gender.MALE ? 'var(--person-male-color)' : '#ff4d8b'}` }}
                                    onClick={handleAvatarClick}
                                    onError={(event) => {
                                        const image = event.currentTarget;
                                        const fallbackUrl = new URL(fallbackAvatar, image.baseURI).href;
                                        if (image.src !== fallbackUrl) image.src = fallbackUrl;
                                    }}
                                />
                                {/* Halo if dead */}
                                {person.isDead && (
                                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                                        <DeceasedHalo size="avatar" />
                                    </div>
                                )}
                                {/* Upload overlay */}
                                <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-full bg-black/0 transition-all group-hover:bg-black/20">
                                    <Camera className="size-10 text-white opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                                </div>
                                {uploadingAvatar && (
                                    <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50">
                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                                    </div>
                                )}
                                <input type="file" ref={avatarInputRef} onChange={handleAvatarChange} accept="image/*" className="hidden" />
                            </div>

                            {/* Status Badge */}
                            <div
                                className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${person.isDead ? 'bg-muted text-muted-foreground' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'}`}
                            >
                                {person.isDead ? 'Đã mất' : 'Còn sống'}
                            </div>
                        </div>

                        {/* Info Column */}
                        <div className="flex-grow">
                            {isEditing ? (
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="col-span-2">
                                        <label className="clay-label">
                                            Họ và tên <span style={{ color: 'var(--destructive)' }}>*</span>
                                        </label>
                                        <Input type="text" value={editForm.name || ''} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} required />
                                    </div>
                                    <div>
                                        <label className="clay-label">
                                            Giới tính <span style={{ color: 'var(--destructive)' }}>*</span>
                                        </label>
                                        <Select value={String(editForm.gender ?? Gender.MALE)} onValueChange={(value) => setEditForm((prev) => ({ ...prev, gender: Number(value) as 0 | 1 }))}>
                                            <SelectTrigger aria-label="Giới tính" className="w-full">
                                                <SelectValue>{editForm.gender === Gender.MALE ? 'Nam' : 'Nữ'}</SelectValue>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value={String(Gender.MALE)}>Nam</SelectItem>
                                                <SelectItem value={String(Gender.FEMALE)}>Nữ</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                                        <label className="clay-label">
                                            CCCD <span style={{ color: 'var(--destructive)' }}>*</span>
                                        </label>
                                        <Input type="text" value={editForm.cccd || ''} onChange={(e) => setEditForm({ ...editForm, cccd: e.target.value })} required />
                                    </div>
                                    <div>
                                        <label className="clay-label">Ngày sinh</label>
                                        <DateInput
                                            value={editForm.birth}
                                            onChange={(value) => setEditForm({ ...editForm, birth: value ? new Date(value) : undefined })}
                                            className="w-full"
                                        />
                                    </div>
                                    <div>
                                        <label className="clay-label">Ngày mất</label>
                                        <DateInput
                                            value={editForm.death}
                                            onChange={(value) => setEditForm({ ...editForm, death: value ? new Date(value) : undefined })}
                                            className="w-full"
                                        />
                                    </div>
                                    <div className="col-span-2 flex items-center gap-2">
                                        <Checkbox
                                            id="isDead"
                                            checked={editForm.isDead || false}
                                            onCheckedChange={(checked) => setEditForm((prev) => ({ ...prev, isDead: checked }))}
                                            className="rounded"
                                        />
                                        <label htmlFor="isDead" className="text-[13px]" style={{ color: 'var(--foreground)' }}>
                                            Đã mất
                                        </label>
                                    </div>
                                    <div className="col-span-2">
                                        <label className="clay-label">Địa chỉ</label>
                                        <Input type="text" value={editForm.address || ''} onChange={(e) => setEditForm({ ...editForm, address: e.target.value })} />
                                    </div>
                                    <div className="col-span-2">
                                        <label className="clay-label">Mô tả</label>
                                        <Textarea value={editForm.desc || ''} onChange={(e) => setEditForm({ ...editForm, desc: e.target.value })} rows={3} />
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {/* Name & Basic Info */}
                                    <div>
                                        <h2 className="text-[20px] font-semibold mb-1" style={{ color: 'var(--foreground)', letterSpacing: '-0.4px' }}>
                                            {person.name}
                                        </h2>
                                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px]" style={{ color: 'var(--muted-foreground)' }}>
                                            <span className="mr-3 flex items-center">
                                                {person.gender === Gender.MALE ? (
                                                    <CirclePlus className="mr-1 size-4 text-blue-500" aria-hidden="true" />
                                                ) : (
                                                    <CirclePlus className="mr-1 size-4 text-pink-500" aria-hidden="true" />
                                                )}
                                                {getGenderText(person.gender)}
                                            </span>
                                            {person.cccd && (
                                                <span className="flex items-center">
                                                    <ContactRound className="mr-1 size-4" aria-hidden="true" />
                                                    {person.cccd}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Details Grid */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                                        <div className="space-y-2">
                                            <p className="clay-label mb-1">Ngày sinh</p>
                                            <p className="text-[13px] font-medium" style={{ color: 'var(--foreground)' }}>
                                                {formatDateDdMmYyyy(person.birth) || '—'}
                                            </p>
                                        </div>
                                        <div className="space-y-2">
                                            <p className="clay-label mb-1">Ngày mất</p>
                                            <div className="text-[13px] font-medium" style={{ color: 'var(--foreground)' }}>
                                                {person.death ? (
                                                    <div className="space-y-0.5">
                                                        <div>{formatDateDdMmYyyy(person.death)}</div>
                                                        {deathLunarDate && (
                                                            <div className="text-[12px] font-normal" style={{ color: 'var(--destructive)' }}>
                                                                {deathLunarDate}
                                                            </div>
                                                        )}
                                                        {ageAtDeath !== null && (
                                                            <div className="text-[12px] font-normal" style={{ color: 'var(--muted-foreground)' }}>
                                                                Hưởng thọ: {ageAtDeath} tuổi
                                                            </div>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <span style={{ color: 'var(--muted-foreground)' }}>—</span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="space-y-2 border-t border-border pt-3 sm:col-span-2">
                                            <p className="clay-label mb-1">Địa chỉ</p>
                                            <p className="text-[13px]" style={{ color: 'var(--foreground)' }}>
                                                {person.address || '—'}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    {person.desc && (
                                        <div className="border-t border-border pt-3">
                                            <p className="clay-label mb-1">Tiểu sử / Mô tả</p>
                                            <p className="text-[13px] leading-relaxed" style={{ color: 'var(--foreground)' }}>
                                                {person.desc}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Parents Info */}
                {loadingParents ? (
                    <div className="flex items-center gap-2 py-3 text-[13px] text-muted-foreground">
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-t-transparent" style={{ borderColor: 'var(--primary)', borderTopColor: 'transparent' }} />
                        Đang tải thông tin cha mẹ...
                    </div>
                ) : parents.length > 0 ? (
                    <section className="space-y-3 border-t border-border pt-5">
                        <h4 className="text-sm font-semibold text-foreground">Cha mẹ</h4>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {parents.map((pc, index) => {
                                const parentSpouse = pc.parent as SpouseWithDetails;
                                const father = typeof parentSpouse.husband === 'object' ? (parentSpouse.husband as Person) : null;
                                const mother = typeof parentSpouse.wife === 'object' ? (parentSpouse.wife as Person) : null;
                                return (
                                    <div key={index} className="space-y-1 border-l-2 border-primary/30 pl-3">
                                        {father && (
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-[11px] font-semibold uppercase tracking-wide w-8" style={{ color: 'var(--person-male-color)' }}>
                                                    Cha
                                                </span>
                                                <span className="text-[13px] font-medium" style={{ color: 'var(--foreground)' }}>
                                                    {father.name}
                                                </span>
                                            </div>
                                        )}
                                        {mother && (
                                            <div className="flex items-center gap-2">
                                                <span className="text-[11px] font-semibold uppercase tracking-wide w-8" style={{ color: '#ff4d8b' }}>
                                                    Mẹ
                                                </span>
                                                <span className="text-[13px] font-medium" style={{ color: 'var(--foreground)' }}>
                                                    {mother.name}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                ) : null}

                {/* Spouse Relationships */}
                <section className="space-y-4 border-t border-border pt-5">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="clay-section-title mb-0">
                            Vợ / Chồng{' '}
                            <span className="text-[13px] font-normal" style={{ color: 'var(--muted-foreground)' }}>
                                ({spouses.length})
                            </span>
                        </h3>
                        {(isAdmin || isEditor) && (
                            <Button onClick={() => onAddSpouse(person)} size="sm">
                                + Thêm vợ/chồng
                            </Button>
                        )}
                    </div>

                    {loadingSpouses ? (
                        <div className="flex items-center gap-2 py-3 text-[13px]" style={{ color: 'var(--muted-foreground)' }}>
                            <div className="animate-spin rounded-full h-4 w-4 border-2 border-t-transparent" style={{ borderColor: 'var(--primary)', borderTopColor: 'transparent' }} />
                            Đang tải...
                        </div>
                    ) : spouses.length === 0 ? (
                        <p className="text-[13px]" style={{ color: 'var(--muted-foreground)' }}>
                            Chưa có thông tin vợ/chồng
                        </p>
                    ) : (
                        <div className="space-y-3">
                            {spouses.map((spouse) => (
                                <div key={spouse._id} className="border-t border-border pt-3 first:border-0 first:pt-0">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <p className="text-[14px] font-semibold" style={{ color: 'var(--foreground)' }}>
                                                {getSpouseName(spouse)}
                                            </p>
                                            {spouse.marriageDate && (
                                                <p className="text-[11px] mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
                                                    Cưới: {formatDateDdMmYyyy(spouse.marriageDate)}
                                                </p>
                                            )}
                                            {spouse.divorceDate && (
                                                <p className="text-[11px]" style={{ color: 'var(--destructive)' }}>
                                                    Ly hôn: {formatDateDdMmYyyy(spouse.divorceDate)}
                                                </p>
                                            )}
                                        </div>
                                        {(isAdmin || isEditor) && (
                                            <div className="flex gap-1.5">
                                                <Button onClick={() => spouse._id && onAddChild(spouse._id)} variant="secondary" size="sm">
                                                    + Thêm con
                                                </Button>
                                                <Button onClick={() => spouse._id && handleDeleteSpouse(spouse._id)} variant="destructive" size="sm">
                                                    Xóa
                                                </Button>
                                            </div>
                                        )}
                                    </div>

                                    {spouse._id && children[spouse._id]?.length > 0 && (
                                            <div className="mt-2 border-t border-border pt-2">
                                                <p className="text-[10px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--muted-foreground)' }}>
                                                    Con cái
                                                </p>
                                                <div className="space-y-0.5">
                                                    {children[spouse._id].map((child) => (
                                                        <div
                                                            key={child._id}
                                                            className="text-[13px] flex justify-between items-center group rounded-[8px] px-2 py-1 -mx-1 transition-colors"
                                                            style={{ color: 'var(--foreground)' }}
                                                            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--muted)')}
                                                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '')}
                                                        >
                                                            <span>
                                                                · {typeof child.child !== 'string' && child.child?.name}
                                                                {child.isAdopted && (
                                                                    <span className="text-[10px] ml-1" style={{ color: 'var(--muted-foreground)' }}>
                                                                        (nuôi)
                                                                    </span>
                                                                )}
                                                            </span>
                                                            {(isAdmin || isEditor) && (
                                                                <Button
                                                                    onClick={() => child._id && handleDeleteChild(child._id)}
                                                                    variant="ghost"
                                                                    size="icon-xs"
                                                                    className="text-destructive opacity-0 transition-opacity group-hover:opacity-100"
                                                                    title="Xóa"
                                                                    aria-label={`Xóa quan hệ con ${typeof child.child !== 'string' ? child.child?.name ?? '' : ''}`}
                                                                >
                                                                    <X className="size-3.5" aria-hidden="true" />
                                                                </Button>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Gallery Section */}
                {!isEditing && <Gallery personId={person._id} onAvatarUpdate={onUpdate} />}

                {/* Actions */}
                <div className="flex justify-end gap-2 pt-1">
                    {isEditing ? (
                        <>
                            <Button onClick={handleCancelEdit} disabled={loading} variant="outline">
                                Hủy
                            </Button>
                            <Button onClick={handleSaveEdit} disabled={loading}>
                                {loading ? 'Đang lưu...' : 'Lưu'}
                            </Button>
                        </>
                    ) : (
                        <Button onClick={onClose} variant="outline">
                            Đóng
                        </Button>
                    )}
                </div>
            </div>
        </Modal>
    );
}
