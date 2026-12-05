'use client';

import React, { useState, useEffect } from 'react';
import Modal from '../Modal/Modal';
import { Button } from 'src/components/ui/button';
import parentChildService, { ParentChild, ParentChildWithDetails } from 'src/services/parentChildService';
import spouseService, { SpouseWithDetails } from 'src/services/spouseService';
import personService, { Person } from 'src/services/personService';
import { formatDateDdMmYyyy } from 'src/utils/dateUtils';
import { Checkbox } from 'src/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from 'src/components/ui/select';

interface ParentChildFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    parentChild?: ParentChildWithDetails | null;
}

export default function ParentChildForm({ isOpen, onClose, onSuccess, parentChild }: ParentChildFormProps) {
    const [formData, setFormData] = useState<Omit<ParentChild, '_id'>>({
        parent: '',
        child: '',
        isAdopted: false,
    });

    const [spouses, setSpouses] = useState<SpouseWithDetails[]>([]);
    const [persons, setPersons] = useState<Person[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (isOpen) {
            loadData();
        }
    }, [isOpen]);

    useEffect(() => {
        if (parentChild) {
            setFormData({
                parent: typeof parentChild.parent === 'string' ? parentChild.parent : parentChild.parent._id || '',
                child: typeof parentChild.child === 'string' ? parentChild.child : parentChild.child._id || '',
                isAdopted: parentChild.isAdopted || false,
            });
        } else {
            setFormData({
                parent: '',
                child: '',
                isAdopted: false,
            });
        }
        setError(null);
    }, [parentChild, isOpen]);

    const loadData = async () => {
        try {
            const [spousesData, personsData] = await Promise.all([spouseService.getAllSpouses(), personService.getAllPersons()]);
            setSpouses(spousesData);
            setPersons(personsData);
        } catch (err) {
            console.error('Failed to load data:', err);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (parentChild?._id) {
                await parentChildService.updateParentChild(parentChild._id, formData);
            } else {
                await parentChildService.createParentChild(formData);
            }
            onSuccess();
            onClose();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Có lỗi xảy ra');
        } finally {
            setLoading(false);
        }
    };

    const getSpouseLabel = (spouse: SpouseWithDetails) => {
        const husbandName = typeof spouse.husband === 'string' ? 'Unknown' : spouse.husband?.name || 'Unknown';
        const wifeName = typeof spouse.wife === 'string' ? 'Unknown' : spouse.wife?.name || 'Unknown';
        const marriageDate = formatDateDdMmYyyy(spouse.marriageDate);
        return `${husbandName} ❤️ ${wifeName}${marriageDate ? ` (${marriageDate})` : ''}`;
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={parentChild ? 'Cập nhật quan hệ cha mẹ-con' : 'Thêm quan hệ cha mẹ-con'}>
            <form onSubmit={handleSubmit} className="space-y-4">
                {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">{error}</div>}

                <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                        Cặp cha mẹ (Spouse Relationship) <span className="text-red-500">*</span>
                    </label>
                    <Select name="parent" required value={formData.parent || null} onValueChange={(value) => setFormData((prev) => ({ ...prev, parent: value ?? '' }))}>
                        <SelectTrigger aria-label="Cặp cha mẹ" className="w-full"><SelectValue placeholder="-- Chọn cặp cha mẹ --" /></SelectTrigger>
                        <SelectContent>
                        {spouses.map((spouse) => (
                            <SelectItem key={spouse._id} value={spouse._id}>
                                {getSpouseLabel(spouse)}
                            </SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground mt-1">Chọn quan hệ vợ chồng của cha mẹ</p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                        Con <span className="text-red-500">*</span>
                    </label>
                    <Select name="child" required value={formData.child || null} onValueChange={(value) => setFormData((prev) => ({ ...prev, child: value ?? '' }))}>
                        <SelectTrigger aria-label="Con" className="w-full"><SelectValue placeholder="-- Chọn con --" /></SelectTrigger>
                        <SelectContent>
                        {persons.map((person) => (
                            <SelectItem key={person._id} value={person._id}>
                                {person.name} {person.birth ? `(${formatDateDdMmYyyy(person.birth)})` : ''}
                            </SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                </div>

                <div>
                    <label className="flex items-center">
                        <Checkbox checked={formData.isAdopted} onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, isAdopted: checked }))} className="mr-2" />
                        <span className="text-sm font-medium text-foreground">Con nuôi</span>
                    </label>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                    <Button type="button" onClick={onClose} variant="outline" disabled={loading}>
                        Hủy
                    </Button>
                    <Button type="submit" disabled={loading}>
                        {loading ? 'Đang xử lý...' : parentChild ? 'Cập nhật' : 'Thêm mới'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
