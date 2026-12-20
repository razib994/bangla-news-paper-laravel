import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavGroup } from '@/types';
import { useCan } from '@/hooks/use-can';
import { Link, usePage } from '@inertiajs/react';
import { ExternalLink, FileText, FolderTree, Grid3x3, LayoutGrid, Megaphone, MessageSquare, Newspaper, Settings, ShieldCheck, Smartphone, UserCog, Users, Video } from 'lucide-react';
import AppLogo from './app-logo';

export function AppSidebar() {
    const can = useCan();
    const { pendingCommentsCount = 0 } = usePage<{ pendingCommentsCount?: number }>().props;

    const allGroups: NavGroup[] = [
        {
            title: 'Overview',
            items: [{ title: 'Dashboard', url: '/backend/dashboard', icon: LayoutGrid, permission: 'dashboard.view' }],
        },
        {
            title: 'Content',
            items: [
                { title: 'Articles', url: '/backend/articles', icon: Newspaper, permission: 'articles.view' },
                { title: 'Categories', url: '/backend/categories', icon: FolderTree, permission: 'categories.view' },
                { title: 'Videos', url: '/backend/videos', icon: Video, permission: 'videos.view' },
                { title: 'Shorts', url: '/backend/shorts', icon: Smartphone, permission: 'videos.view' },
                { title: 'Comments', url: '/backend/comments', icon: MessageSquare, badge: pendingCommentsCount, permission: 'comments.view' },
            ],
        },
        {
            title: 'Monetization',
            items: [{ title: 'Advertisements', url: '/backend/ads', icon: Megaphone, permission: 'ads.view' }],
        },
        {
            title: 'Access Control',
            items: [
                { title: 'Users', url: '/backend/users', icon: Users, permission: 'users.view' },
                { title: 'Roles', url: '/backend/roles', icon: ShieldCheck, permission: 'roles.manage' },
                { title: 'Permissions', url: '/backend/permissions', icon: Grid3x3, permission: 'roles.manage' },
            ],
        },
        {
            title: 'System',
            items: [
                { title: 'Pages', url: '/backend/pages', icon: FileText, permission: 'site-settings.manage' },
                { title: 'Site Settings', url: '/backend/site-settings', icon: Settings, permission: 'site-settings.manage' },
                { title: 'My Account', url: '/backend/settings/profile', match: '/backend/settings', icon: UserCog },
            ],
        },
    ];

    // Show only what this user may open; hide groups that end up empty.
    const groups = allGroups
        .map((g) => ({ ...g, items: g.items.filter((i) => can(i.permission)) }))
        .filter((g) => g.items.length > 0);

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader className="border-b border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent px-3 py-4">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/backend/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="gap-0 py-2">
                <NavMain groups={groups} />
            </SidebarContent>

            <SidebarFooter className="gap-2 border-t border-white/10 p-3">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip="View website" className="h-9 justify-center gap-2 border border-white/10 text-xs font-medium text-slate-300 hover:border-red-500/50 hover:bg-red-500/10 hover:text-white">
                            <a href="/" target="_blank" rel="noopener noreferrer">
                                <ExternalLink />
                                <span>View website</span>
                            </a>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
