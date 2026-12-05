'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useCallback, useState } from 'react';
import { usePathname } from 'next/navigation';
import { CalendarDays, Images, KeyRound, LogIn, TreeDeciduous, UsersRound } from 'lucide-react';
import { useAuth } from 'src/context/AuthContext';
import UserMenu from 'src/components/UserMenu/UserMenu';
import GioBellIcon from 'src/components/GioBellIcon/GioBellIcon';
import ThemeToggle from 'src/components/ThemeToggle/ThemeToggle';
import { useEventNotifications } from 'src/hooks/useEvents';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInset,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarTrigger,
} from 'src/components/ui/sidebar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from 'src/components/ui/tooltip';
import { WorkspaceHeaderContext, WorkspaceHeaderSlots } from './WorkspaceHeaderContext';

const GuestCodeModal = dynamic(() => import('src/components/GuestCodeModal/GuestCodeModal'));

const navigation = [
    { href: '/', label: 'Cây gia phả', icon: TreeDeciduous },
    { href: '/persons', label: 'Thành viên', icon: UsersRound, requiresUser: true },
    { href: '/events', label: 'Lịch sự kiện', icon: CalendarDays },
    { href: '/gallery', label: 'Thư viện ảnh', icon: Images, adminOnly: true },
];

export default function WorkspaceShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isTreeRoute = pathname === '/';
    const { user, isAdmin, logout } = useAuth();
    const [guestCodeModalOpen, setGuestCodeModalOpen] = useState(false);
    const { data: notifications = [] } = useEventNotifications();
    const [headerSlots, setHeaderSlotsState] = useState<WorkspaceHeaderSlots | null>(null);
    const setHeaderSlots = useCallback((slots: WorkspaceHeaderSlots | null) => setHeaderSlotsState(slots), []);

    if (pathname === '/login' || pathname === '/guest-login') return children;

    const visibleNavigation = navigation.filter((item) => (!item.requiresUser || user) && (!item.adminOnly || isAdmin));

    return (
        <WorkspaceHeaderContext.Provider value={setHeaderSlots}>
            <TooltipProvider>
                <SidebarProvider className="h-svh min-h-svh overflow-hidden">
                    <Sidebar collapsible="offcanvas" variant="inset" className="border-sidebar-border">
                        <SidebarHeader className="p-3">
                            <SidebarMenu>
                                <SidebarMenuItem>
                                    <SidebarMenuButton render={<Link href="/" />} size="lg" className="h-12 rounded-xl px-2 hover:bg-sidebar-accent" tooltip="Gia phả dòng họ">
                                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                            <TreeDeciduous className="size-5" aria-hidden="true" />
                                        </span>
                                        <span className="flex min-w-0 flex-col items-start gap-0.5">
                                            <span className="truncate font-semibold">Gia phả dòng họ</span>
                                            <span className="truncate text-xs text-muted-foreground">Không gian gia đình</span>
                                        </span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarHeader>

                        <SidebarContent>
                            <SidebarGroup>
                                <SidebarGroupLabel>Menu</SidebarGroupLabel>
                                <SidebarGroupContent>
                                    <SidebarMenu>
                                        {visibleNavigation.map(({ href, label, icon: Icon }) => (
                                            <SidebarMenuItem key={href}>
                                                <SidebarMenuButton
                                                    render={<Link href={href} />}
                                                    isActive={pathname === href}
                                                    className="data-active:bg-primary/10 data-active:text-primary data-active:font-semibold data-active:hover:bg-primary/15 [&[data-active=true]>svg]:text-primary"
                                                    tooltip={label}
                                                >
                                                    <Icon aria-hidden="true" />
                                                    <span>{label}</span>
                                                </SidebarMenuButton>
                                            </SidebarMenuItem>
                                        ))}
                                        {isAdmin && (
                                            <SidebarMenuItem>
                                                <SidebarMenuButton onClick={() => setGuestCodeModalOpen(true)} tooltip="Quản lý mã khách">
                                                    <KeyRound aria-hidden="true" />
                                                    <span>Quản lý mã khách</span>
                                                </SidebarMenuButton>
                                            </SidebarMenuItem>
                                        )}
                                    </SidebarMenu>
                                </SidebarGroupContent>
                            </SidebarGroup>
                        </SidebarContent>

                        <SidebarFooter>
                            {user ? (
                                <SidebarMenu>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton disabled size="lg" className="h-auto cursor-default py-2">
                                            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                                                <UsersRound className="size-4" aria-hidden="true" />
                                            </span>
                                            <span className="flex min-w-0 flex-col items-start">
                                                <span className="max-w-40 truncate font-medium">{user.username}</span>
                                                <span className="text-xs text-muted-foreground">{user.role}</span>
                                            </span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarMenu>
                            ) : (
                                <SidebarMenu>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton render={<Link href="/guest-login" />} tooltip="Đăng nhập mã khách">
                                            <LogIn aria-hidden="true" />
                                            <span>Đăng nhập mã khách</span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarMenu>
                            )}
                        </SidebarFooter>
                    </Sidebar>

                    <SidebarInset className="min-h-0 min-w-0 overflow-hidden bg-background">
                        <header className={isTreeRoute ? 'pointer-events-none absolute inset-x-0 top-0 z-40 flex h-14 items-center justify-between gap-3 px-3 sm:px-4' : 'flex h-14 shrink-0 items-center justify-between gap-3 bg-transparent px-3 sm:px-4'}>
                            <div className="pointer-events-auto inline-flex min-w-0 items-center gap-0.5 rounded-xl border border-border/80 bg-card/90 p-1 shadow-md backdrop-blur-sm">
                                <Tooltip>
                                    <TooltipTrigger render={<SidebarTrigger aria-label="Mở hoặc thu gọn thanh bên" className="rounded-lg" />} />
                                    <TooltipContent side="bottom">Mở hoặc thu gọn thanh bên</TooltipContent>
                                </Tooltip>
                                {headerSlots?.leading}
                            </div>
                            <div className="pointer-events-auto inline-flex shrink-0 items-center gap-0.5 rounded-xl border border-border/80 bg-card/90 p-1 shadow-md backdrop-blur-sm">
                                <GioBellIcon notifications={notifications} />
                                {headerSlots?.trailing}
                                <ThemeToggle />
                                {user ? (
                                    <UserMenu user={user} onLogout={logout} />
                                ) : (
                                    <Link href="/guest-login" className="inline-flex h-10 items-center rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                                        Đăng nhập
                                    </Link>
                                )}
                            </div>
                        </header>
                        <div className={isTreeRoute ? 'min-h-0 min-w-0 flex-1 overflow-hidden' : 'min-h-0 min-w-0 flex-1 overflow-auto'}>{children}</div>
                    </SidebarInset>
                </SidebarProvider>
                {guestCodeModalOpen && <GuestCodeModal isOpen onClose={() => setGuestCodeModalOpen(false)} />}
            </TooltipProvider>
        </WorkspaceHeaderContext.Provider>
    );
}
