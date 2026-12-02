import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from 'src/components/ui/button';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    pageSize: number;
    totalItems: number;
    onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, pageSize, totalItems, onPageChange }: PaginationProps) {
    if (totalItems === 0) return null;

    return (
        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 bg-transparent px-4 py-3 sm:px-5">
            <p className="text-sm text-muted-foreground" aria-live="polite">
                <span className="font-medium text-foreground">{(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, totalItems)}</span>
                <span> trên {totalItems} thành viên</span>
                <span className="ml-2 hidden sm:inline">· Trang {currentPage} / {totalPages}</span>
            </p>

            <nav className="flex items-center gap-1" aria-label="Phân trang danh sách thành viên">
                {[
                    { label: 'Trang đầu', page: 1, Icon: ChevronFirst, disabled: currentPage === 1 },
                    { label: 'Trang trước', page: Math.max(1, currentPage - 1), Icon: ChevronLeft, disabled: currentPage === 1 },
                ].map(({ label, page, Icon, disabled }) => (
                    <Button
                        key={label}
                        type="button"
                        onClick={() => onPageChange(page)}
                        disabled={disabled}
                        aria-label={label}
                        variant="ghost"
                        size="icon-lg"
                        className="text-muted-foreground"
                    >
                        <Icon className="size-4" aria-hidden="true" />
                    </Button>
                ))}

                {Array.from({ length: Math.min(5, totalPages) }, (_, index) => {
                    let page: number;
                    if (totalPages <= 5) page = index + 1;
                    else if (currentPage <= 3) page = index + 1;
                    else if (currentPage >= totalPages - 2) page = totalPages - 4 + index;
                    else page = currentPage - 2 + index;

                    return (
                        <Button
                            key={page}
                            type="button"
                            onClick={() => onPageChange(page)}
                            aria-current={page === currentPage ? 'page' : undefined}
                            aria-label={`Trang ${page}`}
                            variant={page === currentPage ? 'default' : 'ghost'}
                            size="icon-lg"
                        >
                            {page}
                        </Button>
                    );
                })}

                {[
                    { label: 'Trang sau', page: Math.min(totalPages, currentPage + 1), Icon: ChevronRight, disabled: currentPage === totalPages },
                    { label: 'Trang cuối', page: totalPages, Icon: ChevronLast, disabled: currentPage === totalPages },
                ].map(({ label, page, Icon, disabled }) => (
                    <Button
                        key={label}
                        type="button"
                        onClick={() => onPageChange(page)}
                        disabled={disabled}
                        aria-label={label}
                        variant="ghost"
                        size="icon-lg"
                        className="text-muted-foreground"
                    >
                        <Icon className="size-4" aria-hidden="true" />
                    </Button>
                ))}
            </nav>
        </footer>
    );
}
