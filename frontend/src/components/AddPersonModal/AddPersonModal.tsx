'use client';

import React, { useState } from 'react';
import Modal from '../Modal/Modal';
import { Button } from 'src/components/ui/button';
import DateInput from '../DateInput/DateInput';
import { Input } from 'src/components/ui/input';
import { Textarea } from 'src/components/ui/textarea';
import { Checkbox } from 'src/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from 'src/components/ui/select';
import personService, { Person } from 'src/services/personService';
import { Gender } from 'src/utils/genderUtils';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';

interface AddPersonModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export default function AddPersonModal({ isOpen, onClose, onSuccess }: AddPersonModalProps) {
    const queryClient = useQueryClient();
    const [formData, setFormData] = useState<Omit<Person, '_id'>>({
        cccd: '',
        name: '',
        avatar: '',
        gender: Gender.MALE,
        birth: undefined,
        death: undefined,
        isDead: false,
        address: '',
        desc: '',
    });

    const mutation = useMutation({
        mutationFn: (data: Omit<Person, '_id'>) => personService.createPerson(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['persons'] });
            toast.success('Thêm thành công!');
            onSuccess();
            resetForm();
        },
        onError: (err: any) => {
            toast.error(err.message || 'Failed to create person');
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        mutation.mutate(formData);
    };

    const resetForm = () => {
        setFormData({
            cccd: '',
            name: '',
            avatar: '',
            gender: Gender.MALE,
            birth: undefined,
            death: undefined,
            isDead: false,
            address: '',
            desc: '',
        });
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title="Thêm người mới">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                        CCCD <span className="text-red-500">*</span>
                    </label>
                    <Input
                        type="text"
                        value={formData.cccd || ''}
                        onChange={(e) => setFormData({ ...formData, cccd: e.target.value })}
                        className="w-full"
                        required
                        placeholder="Nhập số CCCD"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                        Họ và tên <span className="text-red-500">*</span>
                    </label>
                    <Input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Avatar URL</label>
                    <Input
                        type="text"
                        value={formData.avatar || ''}
                        onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                        className="w-full"
                        placeholder="https://..."
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Giới tính</label>
                    <Select value={String(formData.gender)} onValueChange={(value) => setFormData({ ...formData, gender: Number(value) as 0 | 1 })}>
                        <SelectTrigger aria-label="Giới tính" className="w-full">
                            <SelectValue>{formData.gender === Gender.MALE ? 'Nam' : 'Nữ'}</SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value={String(Gender.MALE)}>Nam</SelectItem>
                            <SelectItem value={String(Gender.FEMALE)}>Nữ</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Ngày sinh</label>
                    <DateInput
                        value={formData.birth ? new Date(formData.birth).toISOString().split('T')[0] : ''}
                        onChange={(value) => setFormData({ ...formData, birth: value ? new Date(value) : undefined })}
                        className="w-full"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Ngày mất</label>
                    <DateInput
                        value={formData.death ? new Date(formData.death).toISOString().split('T')[0] : ''}
                        onChange={(value) => setFormData({ ...formData, death: value ? new Date(value) : undefined })}
                        className="w-full"
                    />
                </div>

                <div className="flex items-center">
                    <Checkbox
                        id="isDead"
                        checked={formData.isDead}
                        onCheckedChange={(checked) => setFormData({ ...formData, isDead: checked })}
                    />
                    <label htmlFor="isDead" className="ml-2 block text-sm text-foreground">
                        Đã mất
                    </label>
                </div>

                <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Địa chỉ</label>
                    <Input
                        type="text"
                        value={formData.address || ''}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Mô tả</label>
                    <Textarea
                        value={formData.desc || ''}
                        onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                        className="w-full"
                        rows={3}
                    />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                    <Button type="button" onClick={handleClose} variant="outline" disabled={mutation.isPending}>
                        Hủy
                    </Button>
                    <Button type="submit" disabled={mutation.isPending}>
                        {mutation.isPending ? 'Đang lưu...' : 'Thêm người'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
