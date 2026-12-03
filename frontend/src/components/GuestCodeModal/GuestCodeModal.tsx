'use client';

import React, { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Copy, LoaderCircle, Plus, ShieldCheck, Trash2, UserRoundX } from 'lucide-react';
import { toast } from 'react-toastify';
import authService from 'src/services/authService';
import { formatDateTimeDdMmYyyy } from 'src/utils/dateUtils';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from 'src/components/ui/select';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from 'src/components/ui/dialog';

interface GuestCode {
    _id: string;
    code: string;
    expiredAt: string;
    note: string;
    role?: string;
    isActive: boolean;
    createdAt: string;
}

interface GuestCodeModalProps {
    isOpen: boolean;
    onClose: () => void;
}

function isExpired(code: GuestCode): boolean {
    return new Date(code.expiredAt).getTime() < Date.now();
}

export default function GuestCodeModal({ isOpen, onClose }: GuestCodeModalProps) {
    const queryClient = useQueryClient();
    const [note, setNote] = useState('');
    const [duration, setDuration] = useState(7);
    const [role, setRole] = useState('view');
    const [pendingAction, setPendingAction] = useState<{ code: GuestCode; action: 'revoke' | 'delete' } | null>(null);

    const { data: codes = [], isLoading } = useQuery<GuestCode[]>({
        queryKey: ['guestCodes'],
        queryFn: async () => (await authService.listGuestCodes()).data,
        enabled: isOpen,
    });
    const orderedCodes = useMemo(() => codes, [codes]);

    const generateMutation = useMutation({
        mutationFn: (data: { duration: number; note: string; role: string }) =>
            authService.generateGuestCode(data.duration, data.note, data.role),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['guestCodes'] });
            toast.success('Tạo mã thành công.');
            setNote('');
            setDuration(7);
            setRole('view');
        },
        onError: () => toast.error('Không thể tạo mã khách.'),
    });

    const revokeMutation = useMutation({
        mutationFn: (id: string) => authService.revokeGuestCode(id),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['guestCodes'] });
            setPendingAction(null);
            toast.success('Đã hủy mã khách.');
        },
        onError: () => toast.error('Không thể hủy mã khách.'),
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => authService.deleteRevokedGuestCode(id),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['guestCodes'] });
            setPendingAction(null);
            toast.success('Đã xóa mã khách đã hủy khỏi cơ sở dữ liệu.');
        },
        onError: () => toast.error('Không thể xóa mã khách. Chỉ mã đã hủy mới được xóa.'),
    });

    const handleGenerate = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        generateMutation.mutate({ duration, note: note.trim(), role });
    };

    const copyCode = async (value: string) => {
        try {
            await navigator.clipboard.writeText(value);
            toast.success('Đã sao chép mã.');
        } catch {
            toast.error('Trình duyệt không cho phép sao chép mã.');
        }
    };

    const formatDate = (value: string) => formatDateTimeDdMmYyyy(value);

    return (
        <>
            <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
                <DialogContent className="w-[min(94vw,58rem)] max-w-[58rem] gap-0 p-0">
                    <DialogHeader className="border-b border-border px-5 py-4 sm:px-6">
                        <DialogTitle className="text-lg">Quản lý mã khách</DialogTitle>
                        <DialogDescription>Tạo mã truy cập, theo dõi thời hạn và dọn các mã đã hủy.</DialogDescription>
                    </DialogHeader>

                    <div className="max-h-[min(76dvh,44rem)] space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
                        <section aria-labelledby="guest-code-create-title" className="space-y-3">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
                                <h3 id="guest-code-create-title" className="text-sm font-semibold">Tạo mã mới</h3>
                            </div>
                            <form onSubmit={handleGenerate} className="grid gap-3 sm:grid-cols-[minmax(0,1.5fr)_minmax(8rem,1fr)_minmax(8rem,1fr)_auto] sm:items-end">
                                <label className="space-y-1.5 text-sm">
                                    <span className="text-muted-foreground">Ghi chú <span className="text-destructive">*</span></span>
                                    <Input
                                        value={note}
                                        onChange={(event) => setNote(event.target.value)}
                                        placeholder="Ví dụ: Chú Bảy, Cô Ba…"
                                        maxLength={100}
                                        required
                                    />
                                </label>
                                <div className="space-y-1.5 text-sm">
                                    <span className="text-muted-foreground">Quyền hạn</span>
                                    <Select value={role} onValueChange={(value) => setRole(value ?? 'view')}>
                                        <SelectTrigger aria-label="Quyền hạn" className="w-full"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="view">Chỉ xem</SelectItem>
                                            <SelectItem value="edit">Chỉnh sửa</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <label className="space-y-1.5 text-sm">
                                    <span className="text-muted-foreground">Thời hạn (ngày)</span>
                                    <Input
                                        type="number"
                                        min={1}
                                        max={365}
                                        value={duration}
                                        onChange={(event) => setDuration(Math.min(365, Math.max(1, Number(event.target.value) || 1)))}
                                        required
                                    />
                                </label>
                                <Button type="submit" disabled={generateMutation.isPending || !note.trim()}>
                                    {generateMutation.isPending ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <Plus aria-hidden="true" />}
                                    Tạo mã
                                </Button>
                            </form>
                        </section>

                        <section aria-labelledby="guest-code-list-title" className="space-y-3">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h3 id="guest-code-list-title" className="text-sm font-semibold">Mã đã tạo</h3>
                                <p className="text-xs text-muted-foreground">
                                    {codes.length} mã · {codes.filter((code) => !code.isActive).length} mã đã hủy
                                </p>
                            </div>

                            {isLoading ? (
                                <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
                                    <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                                    Đang tải danh sách mã…
                                </div>
                            ) : orderedCodes.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <UserRoundX className="size-7 text-muted-foreground" aria-hidden="true" />
                                    <p className="mt-2 text-sm font-medium">Chưa có mã khách</p>
                                    <p className="mt-1 text-xs text-muted-foreground">Mã mới sẽ xuất hiện ở đây.</p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full min-w-[690px] text-left text-sm">
                                        <thead>
                                            <tr className="border-b border-border text-xs font-medium text-muted-foreground">
                                                <th scope="col" className="py-2 pr-3">Mã</th>
                                                <th scope="col" className="py-2 px-3">Ghi chú</th>
                                                <th scope="col" className="py-2 px-3">Quyền</th>
                                                <th scope="col" className="py-2 px-3">Hết hạn</th>
                                                <th scope="col" className="py-2 px-3">Trạng thái</th>
                                                <th scope="col" className="py-2 pl-3 text-right">Thao tác</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {orderedCodes.map((code) => {
                                                const revoked = !code.isActive;
                                                const expired = !revoked && isExpired(code);
                                                return (
                                                    <tr key={code._id} className="border-b border-border/70 last:border-0">
                                                        <td className="py-3 pr-3">
                                                            <div className="flex items-center gap-1.5">
                                                                <code className="font-mono text-[13px] font-semibold tracking-wide">{code.code}</code>
                                                                <Button type="button" variant="ghost" size="icon-sm" aria-label={'Sao chép mã ' + code.code} onClick={() => void copyCode(code.code)}>
                                                                    <Copy aria-hidden="true" />
                                                                </Button>
                                                            </div>
                                                        </td>
                                                        <td className="max-w-40 truncate px-3 text-muted-foreground">{code.note || '—'}</td>
                                                        <td className="px-3">
                                                            <span className="rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                                                                {code.role === 'edit' ? 'Chỉnh sửa' : 'Chỉ xem'}
                                                            </span>
                                                        </td>
                                                        <td className="whitespace-nowrap px-3 text-xs text-muted-foreground">{formatDate(code.expiredAt)}</td>
                                                        <td className="px-3">
                                                            <span className={'whitespace-nowrap rounded-full px-2 py-0.5 text-xs ' + (revoked ? 'bg-muted text-muted-foreground' : expired ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary')}>
                                                                {revoked ? 'Đã hủy' : expired ? 'Hết hạn' : 'Hoạt động'}
                                                            </span>
                                                        </td>
                                                        <td className="py-3 pl-3 text-right">
                                                            {revoked ? (
                                                                <Button
                                                                    type="button"
                                                                    variant="ghost"
                                                                    size="icon-sm"
                                                                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                                                    aria-label={'Xóa mã đã hủy ' + code.code}
                                                                    title="Xóa dữ liệu đã hủy"
                                                                    onClick={() => setPendingAction({ code, action: 'delete' })}
                                                                    disabled={deleteMutation.isPending}
                                                                >
                                                                    <Trash2 aria-hidden="true" />
                                                                </Button>
                                                            ) : (
                                                                <Button
                                                                    type="button"
                                                                    variant="outline"
                                                                    size="sm"
                                                                    onClick={() => setPendingAction({ code, action: 'revoke' })}
                                                                    disabled={revokeMutation.isPending}
                                                                >
                                                                    Hủy mã
                                                                </Button>
                                                            )}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </section>
                    </div>
                </DialogContent>
            </Dialog>

            <Dialog open={Boolean(pendingAction)} onOpenChange={(open) => !open && setPendingAction(null)}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>{pendingAction?.action === 'delete' ? 'Xóa hẳn mã khách?' : 'Hủy mã khách?'}</DialogTitle>
                        <DialogDescription>
                            Mã <span className="font-mono font-medium text-foreground">{pendingAction?.code.code}</span>
                            {pendingAction?.action === 'delete'
                                ? ' sẽ bị xóa khỏi cơ sở dữ liệu. Thao tác này không thể hoàn tác.'
                                : ' sẽ không thể dùng để đăng nhập. Record vẫn được giữ lại để tra cứu.'}
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setPendingAction(null)} disabled={deleteMutation.isPending || revokeMutation.isPending}>Quay lại</Button>
                        <Button
                            type="button"
                            variant={pendingAction?.action === 'delete' ? 'destructive' : 'default'}
                            onClick={() => {
                                if (!pendingAction) return;
                                if (pendingAction.action === 'delete') deleteMutation.mutate(pendingAction.code._id);
                                else revokeMutation.mutate(pendingAction.code._id);
                            }}
                            disabled={!pendingAction || deleteMutation.isPending || revokeMutation.isPending}
                        >
                            {deleteMutation.isPending || revokeMutation.isPending ? (
                                <LoaderCircle className="animate-spin" aria-hidden="true" />
                            ) : pendingAction?.action === 'delete' ? (
                                <Trash2 aria-hidden="true" />
                            ) : (
                                <UserRoundX aria-hidden="true" />
                            )}
                            {pendingAction?.action === 'delete' ? 'Xóa hẳn' : 'Hủy mã'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
