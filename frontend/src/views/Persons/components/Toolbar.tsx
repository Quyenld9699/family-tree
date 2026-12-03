import { ListFilter, Plus, Search, TriangleAlert } from 'lucide-react';
import { FilterMode, PAGE_SIZE_OPTIONS, PageSize } from '../types';
import { useAuth } from 'src/context/AuthContext';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from 'src/components/ui/select';

interface ToolbarProps {
    search: string;
    onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    pageSize: PageSize;
    onPageSizeChange: (value: string) => void;
    onAddPerson: () => void;
    isolatedCount: number;
    filterMode: FilterMode;
    onFilterModeChange: (mode: FilterMode) => void;
}

export default function Toolbar({ search, onSearchChange, pageSize, onPageSizeChange, onAddPerson, isolatedCount, filterMode, onFilterModeChange }: ToolbarProps) {
    const { isAdmin, isEditor } = useAuth();

    return (
        <div className="z-10 shrink-0 bg-background">
            <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between md:px-6 lg:px-8">
                <label className="relative block w-full sm:max-w-md">
                    <span className="sr-only">Tìm thành viên theo tên hoặc CCCD</span>
                    <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                    <Input
                        type="search"
                        value={search}
                        onChange={onSearchChange}
                        placeholder="Tìm theo tên hoặc CCCD..."
                        className="h-11 pl-9"
                    />
                </label>

                <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
                    {isolatedCount > 0 && (
                        <Button
                            type="button"
                            onClick={() => onFilterModeChange(filterMode === 'isolated' ? 'all' : 'isolated')}
                            aria-pressed={filterMode === 'isolated'}
                            title="Lọc người chưa có mối liên hệ nào trong cây"
                            variant={filterMode === 'isolated' ? 'secondary' : 'outline'}
                            size="lg"
                            className={filterMode === 'isolated' ? 'border-primary/30 text-primary' : 'text-muted-foreground'}
                        >
                            <TriangleAlert className="size-4" aria-hidden="true" />
                            <span className="whitespace-nowrap">{isolatedCount} chưa liên kết</span>
                        </Button>
                    )}

                    <div className="relative">
                        <span className="sr-only">Số thành viên trên mỗi trang</span>
                        <ListFilter className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                        <Select value={String(pageSize)} onValueChange={(value) => { if (value !== null) onPageSizeChange(value); }}>
                            <SelectTrigger aria-label="Số thành viên trên mỗi trang" className="h-11 min-w-32 pl-9">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                            {PAGE_SIZE_OPTIONS.map((size) => (
                                <SelectItem key={size} value={String(size)}>
                                    {size} / trang
                                </SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {(isAdmin || isEditor) && (
                        <Button
                            type="button"
                            onClick={onAddPerson}
                            size="lg"
                        >
                            <Plus className="size-4" aria-hidden="true" />
                            <span>Thêm thành viên</span>
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
