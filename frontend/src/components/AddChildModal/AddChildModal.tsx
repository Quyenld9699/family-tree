'use client';

import React, { useState, useEffect, useRef } from 'react';
import Modal from '../Modal/Modal';
import { Button } from 'src/components/ui/button';
import parentChildService, { ParentChild } from 'src/services/parentChildService';
import personService, { Person } from 'src/services/personService';
import { getGenderText } from 'src/utils/genderUtils';
import { formatDateDdMmYyyy } from 'src/utils/dateUtils';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { Check } from 'lucide-react';
import { Input } from 'src/components/ui/input';
import { Checkbox } from 'src/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from 'src/components/ui/select';

interface AddChildModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    spouseId: string | null;
}

export default function AddChildModal({ isOpen, onClose, onSuccess, spouseId }: AddChildModalProps) {
    const queryClient = useQueryClient();
    const [searchType, setSearchType] = useState<'name' | 'cccd'>('name');
    const [searchQuery, setSearchQuery] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [selectedChild, setSelectedChild] = useState<Person | null>(null);
    const [isAdopted, setIsAdopted] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);

    // Close suggestions when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Reset form when modal opens
    useEffect(() => {
        if (isOpen) {
            resetForm();
        }
    }, [isOpen]);

    const resetForm = () => {
        setSearchQuery('');
        setSelectedChild(null);
        setIsAdopted(false);
        setError(null);
        setShowSuggestions(false);
    };

    // Query for all persons (cached)
    const { data: allPersons = [] } = useQuery({
        queryKey: ['persons'],
        queryFn: () => personService.getAllPersons(),
        staleTime: 5 * 60 * 1000, // 5 minutes
        enabled: isOpen, // Only fetch when modal is open
    });

    // Filter suggestions based on search query
    const suggestions = React.useMemo(() => {
        if (searchQuery.trim().length < 2) return [];
        return allPersons
            .filter((p) => {
                if (searchType === 'name') {
                    return p.name.toLowerCase().includes(searchQuery.toLowerCase());
                } else {
                    return p.cccd?.includes(searchQuery);
                }
            })
            .slice(0, 10);
    }, [allPersons, searchQuery, searchType]);

    // Show suggestions when query changes and has results
    useEffect(() => {
        if (searchQuery.trim().length >= 2 && suggestions.length > 0 && !selectedChild) {
            setShowSuggestions(true);
        } else {
            setShowSuggestions(false);
        }
    }, [searchQuery, suggestions.length, selectedChild]);

    const handleSelectPerson = (person: Person) => {
        setSelectedChild(person);
        setSearchQuery(searchType === 'name' ? person.name : person.cccd || '');
        setShowSuggestions(false);
    };

    // Mutation for adding child
    const addChildMutation = useMutation({
        mutationFn: (data: { spouseId: string; childId: string; isAdopted: boolean }) => {
            const childData: Omit<ParentChild, '_id'> = {
                parent: data.spouseId,
                child: data.childId,
                isAdopted: data.isAdopted,
            };
            return parentChildService.createParentChild(childData);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['children'] });
            queryClient.invalidateQueries({ queryKey: ['parents'] });
            toast.success('Thêm con thành công!');
            onSuccess();
            onClose();
        },
        onError: (err: any) => {
            console.error('Failed to add child:', err);
            toast.error(err.response?.data?.message || 'Thêm con thất bại');
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!selectedChild) {
            toast.warning('Vui lòng chọn một người từ danh sách gợi ý!');
            return;
        }

        if (!spouseId) {
            toast.error('Không tìm thấy thông tin quan hệ vợ/chồng!');
            return;
        }

        if (!selectedChild._id) {
            toast.error('Thông tin người được chọn không hợp lệ!');
            return;
        }

        addChildMutation.mutate({
            spouseId,
            childId: selectedChild._id,
            isAdopted,
        });
    };

    const handleSearchTypeChange = (type: 'name' | 'cccd') => {
        setSearchType(type);
        setSearchQuery('');
        setSelectedChild(null);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Thêm con cái">
            <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                    <div className="clay-card-inner text-[13px]" style={{ color: 'var(--destructive)', backgroundColor: '#fee2e2', borderColor: '#fecaca' }}>
                        {error}
                    </div>
                )}

                {/* Search Type + Input */}
                <div className="flex gap-3">
                    <div className="w-28 flex-shrink-0">
                        <label className="clay-label">Tìm theo</label>
                        <Select value={searchType} onValueChange={(value) => handleSearchTypeChange(value as 'name' | 'cccd')}>
                            <SelectTrigger aria-label="Tìm theo" className="w-full">
                                <SelectValue>{searchType === 'name' ? 'Tên' : 'CCCD'}</SelectValue>
                            </SelectTrigger>
                            <SelectContent><SelectItem value="name">Tên</SelectItem><SelectItem value="cccd">CCCD</SelectItem></SelectContent>
                        </Select>
                    </div>
                    <div className="flex-1">
                        <label className="clay-label">
                            Chọn con <span style={{ color: 'var(--destructive)' }}>*</span>
                        </label>
                        <div ref={wrapperRef} className="relative">
                            <Input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setSelectedChild(null);
                                }}
                                placeholder={searchType === 'name' ? 'Nhập tên con...' : 'Nhập số CCCD...'}
                                className="w-full"
                                required
                            />
                            {showSuggestions && suggestions.length > 0 && (
                                <div
                                    className="absolute top-full left-0 right-0 mt-1 rounded-[12px] border max-h-52 overflow-y-auto z-20"
                                    style={{ backgroundColor: 'var(--popover)', borderColor: 'var(--border)', boxShadow: '0 4px 16px rgba(10,10,10,0.08)' }}
                                >
                                    {suggestions.map((p) => (
                                        <div
                                            key={p._id}
                                            onClick={() => handleSelectPerson(p)}
                                            className="px-3 py-2.5 cursor-pointer transition-colors border-b last:border-b-0"
                                            style={{ borderColor: 'var(--border)' }}
                                            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--muted)')}
                                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '')}
                                        >
                                            <div className="text-[13px] font-semibold" style={{ color: 'var(--foreground)' }}>
                                                {p.name}
                                            </div>
                                            <div className="text-[11px]" style={{ color: 'var(--muted-foreground)' }}>
                                                CCCD: {p.cccd || 'N/A'} · {getGenderText(p.gender)}
                                                {p.birth ? ` · ${formatDateDdMmYyyy(p.birth)}` : ''}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {showSuggestions && suggestions.length === 0 && searchQuery.length >= 2 && (
                                <div
                                    className="absolute top-full left-0 right-0 mt-1 rounded-[12px] border p-3 text-[13px]"
                                    style={{ backgroundColor: 'var(--popover)', borderColor: 'var(--border)', color: 'var(--muted-foreground)' }}
                                >
                                    Không tìm thấy kết quả
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {selectedChild && (
                    <div className="clay-card-inner flex items-center gap-2">
                        <Check className="size-4 text-emerald-600" aria-hidden="true" />
                        <span className="text-[13px]" style={{ color: 'var(--foreground)' }}>
                            Đã chọn: <strong>{selectedChild.name}</strong>
                        </span>
                    </div>
                )}
                <p className="text-[11px]" style={{ color: 'var(--muted-foreground)' }}>
                    Nếu chưa có người trong danh sách, hãy thêm người mới trước
                </p>

                {/* Is Adopted */}
                <div className="flex items-center gap-2">
                    <Checkbox id="isAdopted" checked={isAdopted} onCheckedChange={setIsAdopted} />
                    <label htmlFor="isAdopted" className="text-[13px]" style={{ color: 'var(--foreground)' }}>
                        Con nuôi
                    </label>
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-2 pt-2">
                    <Button type="button" onClick={onClose} disabled={addChildMutation.isPending} variant="outline">
                        Hủy
                    </Button>
                    <Button type="submit" disabled={addChildMutation.isPending}>
                        {addChildMutation.isPending ? 'Đang xử lý...' : 'Thêm con'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
