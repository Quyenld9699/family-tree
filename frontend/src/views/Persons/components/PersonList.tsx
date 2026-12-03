import Image from 'next/image';
import { CalendarPlus, TriangleAlert } from 'lucide-react';
import { Person } from 'src/services/personService';
import { isMale } from 'src/utils/genderUtils';
import { Avatar_Male, Avatar_Female } from 'src/constants/imagePaths';
import { getBirthDate } from '../utils';
import { SortDirection, SortField } from '../types';
import { Button } from 'src/components/ui/button';
import { cloudinaryImageUrl } from 'src/utils/cloudinaryImageUrl';
import { UsersRound } from 'lucide-react';

interface PersonListProps {
    paginated: Person[];
    connectedIds: Set<string>;
    currentPage: number;
    pageSize: number;
    sortField: SortField;
    sortDirection: SortDirection;
    onSort: (field: SortField) => void;
    onPersonClick: (person: Person) => void;
    canEdit: boolean;
    onPushEvent: (person: Person) => void;
}

export default function PersonList({ paginated, connectedIds, currentPage, pageSize, sortField, sortDirection, onSort, onPersonClick, canEdit, onPushEvent }: PersonListProps) {
    if (paginated.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <UsersRound className="mb-4 size-14 text-muted-foreground/40" strokeWidth={1} aria-hidden="true" />
                <p className="text-lg font-medium">Không tìm thấy thành viên nào</p>
                <p className="text-sm text-muted-foreground">Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto px-3 pt-1 sm:px-4">
            <table className="min-w-[760px] w-full border-separate border-spacing-x-0 border-spacing-y-2">
                <thead className="text-muted-foreground">
                    <tr>
                        <th scope="col" className="w-16 px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider">
                            #
                        </th>
                        <th
                            scope="col"
                            className="cursor-pointer px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider transition-colors hover:text-primary"
                            onClick={() => onSort('name')}
                        >
                            <div className="flex items-center gap-1">
                                Thành viên
                                {sortField === 'name' && <span className="text-primary">{sortDirection === 'asc' ? '↑' : '↓'}</span>}
                            </div>
                        </th>
                        <th
                            scope="col"
                            className="w-36 cursor-pointer px-4 py-2 text-center text-xs font-semibold uppercase tracking-wider transition-colors hover:text-primary"
                            onClick={() => onSort('birth')}
                        >
                            <div className="flex items-center justify-center gap-1">
                                Ngày sinh
                                {sortField === 'birth' && <span className="text-primary">{sortDirection === 'asc' ? '↑' : '↓'}</span>}
                            </div>
                        </th>
                        <th
                            scope="col"
                            className="w-36 cursor-pointer px-4 py-2 text-center text-xs font-semibold uppercase tracking-wider transition-colors hover:text-primary"
                            onClick={() => onSort('status')}
                        >
                            <div className="flex items-center justify-center gap-1">
                                Trạng thái
                                {sortField === 'status' && <span className="text-primary">{sortDirection === 'asc' ? '↑' : '↓'}</span>}
                            </div>
                        </th>
                        <th scope="col" className="w-48 px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider">
                            CCCD
                        </th>
                        {canEdit && (
                            <th scope="col" className="w-24 px-4 py-2 text-center text-xs font-semibold uppercase tracking-wider">
                                Sự kiện
                            </th>
                        )}
                    </tr>
                </thead>
                <tbody>
                    {paginated.map((person, idx) => {
                        const isIsolated = person._id ? !connectedIds.has(person._id) : false;
                        const isDeceased = person.isDead === true;
                        const avatarSrc = person.avatar?.trim() ? person.avatar : isMale(person.gender) ? Avatar_Male : Avatar_Female;
                        const displayAvatarSrc = cloudinaryImageUrl(avatarSrc, { width: 80, height: 80 });
                        const birthDate = getBirthDate(person);
                        const rowNum = (currentPage - 1) * pageSize + idx + 1;
                        const borderColor = isMale(person.gender) ? 'border-blue-400' : 'border-pink-400';
                        const cellBackground = isIsolated ? 'bg-secondary/60' : 'bg-card';
                        const cellHover = 'border-y border-transparent transition-colors duration-150 group-hover:border-y-primary/50 group-hover:bg-primary/[0.04]';

                        return (
                            <tr
                                key={person._id ?? idx}
                                onClick={() => onPersonClick(person)}
                                className="group cursor-pointer"
                            >
                                <td className={`${cellHover} whitespace-nowrap rounded-l-xl border-l border-l-transparent px-4 py-3 text-center text-sm text-muted-foreground group-hover:border-l-primary/50 ${cellBackground}`}>{rowNum}</td>
                                <td className={`${cellHover} whitespace-nowrap px-4 py-3 ${cellBackground}`}>
                                    <div className="flex items-center">
                                        <div className={`flex-shrink-0 h-10 w-10 relative`}>
                                            <Image
                                                className={`rounded-full object-cover border-2 ${borderColor} ${isDeceased ? 'grayscale' : ''}`}
                                                src={displayAvatarSrc}
                                                alt={person.name}
                                                fill
                                                sizes="40px"
                                                unoptimized={displayAvatarSrc !== avatarSrc}
                                            />
                                        </div>
                                        <div className="ml-4">
                                            <div className={`text-sm font-medium ${isDeceased ? 'text-muted-foreground' : 'text-foreground'}`}>{person.name}</div>
                                            <div className="text-xs text-muted-foreground">{isMale(person.gender) ? 'Nam' : 'Nữ'}</div>
                                            {isIsolated && (
                                                <div className="mt-0.5 flex max-w-[180px] items-center gap-1 truncate text-[11px] font-medium text-amber-700">
                                                    <TriangleAlert className="size-3 shrink-0" aria-hidden="true" />
                                                    <span>Chưa có liên hệ</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </td>
                                <td className={`${cellHover} whitespace-nowrap px-4 py-3 text-center text-sm text-muted-foreground ${cellBackground}`}>{birthDate || '—'}</td>
                                <td className={`${cellHover} whitespace-nowrap px-4 py-3 text-center ${cellBackground}`}>
                                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold leading-4 ${isDeceased ? 'bg-muted text-muted-foreground' : 'bg-emerald-100 text-emerald-800'}`}>
                                        {isDeceased ? 'Đã mất' : 'Còn sống'}
                                    </span>
                                </td>
                                <td className={`${cellHover} whitespace-nowrap px-4 py-3 text-sm font-mono text-muted-foreground ${canEdit ? '' : 'rounded-r-xl border-r border-r-transparent group-hover:border-r-primary/50'} ${cellBackground}`}>{person.cccd || '—'}</td>
                                {canEdit && (
                                    <td className={`${cellHover} whitespace-nowrap rounded-r-xl border-r border-r-transparent px-4 py-3 text-center group-hover:border-r-primary/50 ${cellBackground}`}>
                                        <Button
                                            onClick={(ev) => {
                                                ev.stopPropagation();
                                                onPushEvent(person);
                                            }}
                                            title="Tạo/cập nhật sự kiện giỗ & sinh nhật"
                                            variant="ghost"
                                            size="icon-lg"
                                            className="text-muted-foreground hover:text-primary"
                                            aria-label={`Tạo hoặc cập nhật sự kiện cho ${person.name}`}
                                        >
                                            <CalendarPlus className="size-4" aria-hidden="true" />
                                        </Button>
                                    </td>
                                )}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
