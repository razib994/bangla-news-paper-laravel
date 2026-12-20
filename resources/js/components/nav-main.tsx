import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavGroup } from '@/types';
import { Link, usePage } from '@inertiajs/react';

export function NavMain({ groups = [] }: { groups: NavGroup[] }) {
    const { url } = usePage();
    const path = url.split('?')[0];
    const isActive = (match: string) => path === match || path.startsWith(match + '/');

    return (
        <>
            {groups.map((group) => (
                <SidebarGroup key={group.title} className="px-3 py-2">
                    <SidebarGroupLabel className="mb-1 px-2 text-[10px] font-bold tracking-[0.16em] text-slate-500 uppercase">{group.title}</SidebarGroupLabel>
                    <SidebarMenu>
                        {group.items.map((item) => {
                            const active = isActive(item.match ?? item.url);
                            return (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={active}
                                        tooltip={item.title}
                                        className={`relative h-10 gap-3 px-3 ${
                                            active
                                                ? 'bg-gradient-to-r from-red-600/25 to-red-600/5 font-semibold text-white shadow-[inset_0_0_0_1px_rgba(239,68,68,0.25)] before:absolute before:top-2 before:bottom-2 before:-left-3 before:w-1 before:rounded-r-full before:bg-red-500'
                                                : 'text-slate-300 hover:bg-white/5 hover:text-white'
                                        }`}
                                    >
                                        <Link href={item.url} prefetch>
                                            {item.icon && <item.icon className={`!size-[18px] ${active ? 'text-red-400' : 'text-slate-400'}`} />}
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                    {!!item.badge && item.badge > 0 && (
                                        <SidebarMenuBadge className="top-2.5 right-3 min-w-5 rounded-full bg-red-600 px-1.5 text-[10px] font-bold text-white shadow shadow-red-900/50">{item.badge > 99 ? '99+' : item.badge}</SidebarMenuBadge>
                                    )}
                                </SidebarMenuItem>
                            );
                        })}
                    </SidebarMenu>
                </SidebarGroup>
            ))}
        </>
    );
}
