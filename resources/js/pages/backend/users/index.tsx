import { FlashMessage } from '@/components/flash-message';
import Heading from '@/components/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCan } from '@/hooks/use-can';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface Row { id: number; name: string; email: string; is_active: boolean; roles: string[]; is_self: boolean; created_at: string }
interface Props {
    users: { data: Row[]; links: { url: string | null; label: string; active: boolean }[] };
    filters: { q?: string; role?: string };
    roles: string[];
}

export default function UsersIndex({ users, filters, roles }: Props) {
    const can = useCan();
    const [q, setQ] = useState(filters.q ?? '');
    const go = (extra: Record<string, string | undefined> = {}) =>
        router.get(route('backend.users.index'), { q: q || undefined, role: filters.role, ...extra }, { preserveState: true, replace: true });
    const destroy = (u: Row) => confirm(`Delete ${u.name}?`) && router.delete(route('backend.users.destroy', u.id));

    return (
        <AppLayout breadcrumbs={[{ title: 'Users', href: '/backend/users' }]}>
            <Head title="Users" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Heading title="Users" description="Staff who can sign in to this admin panel" />
                    {can('users.create') && <Button asChild><Link href={route('backend.users.create')}><Plus className="mr-1 h-4 w-4" />New User</Link></Button>}
                </div>
                <FlashMessage />
                <form onSubmit={(e) => { e.preventDefault(); go(); }} className="flex flex-wrap gap-2">
                    <Input className="max-w-xs" placeholder="Search name or email…" value={q} onChange={(e) => setQ(e.target.value)} />
                    <select className="h-9 rounded-lg border border-input bg-transparent px-2.5 text-sm" value={filters.role ?? ''} onChange={(e) => go({ role: e.target.value || undefined })}>
                        <option value="">All roles</option>
                        {roles.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                    <Button type="submit" variant="outline">Search</Button>
                </form>
                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="border-b bg-muted/50 text-left">
                            <tr>{['Name', 'Email', 'Roles', 'Status', 'Joined', ''].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr>
                        </thead>
                        <tbody>
                            {users.data.length === 0 && <tr><td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">No users found.</td></tr>}
                            {users.data.map((u) => (
                                <tr key={u.id} className="border-b last:border-0 hover:bg-muted/30">
                                    <td className="px-4 py-3 font-medium">{u.name}{u.is_self && <span className="ml-2 text-xs text-muted-foreground">(you)</span>}</td>
                                    <td className="px-4 py-3">{u.email}</td>
                                    <td className="px-4 py-3 space-x-1">
                                        {u.roles.length === 0 ? <span className="text-muted-foreground">—</span> : u.roles.map((r) => <Badge key={r} variant={r === 'Super Admin' ? 'default' : 'secondary'}>{r}</Badge>)}
                                    </td>
                                    <td className="px-4 py-3">{u.is_active ? <Badge variant="secondary">Active</Badge> : <Badge variant="outline">Inactive</Badge>}</td>
                                    <td className="px-4 py-3 text-xs text-muted-foreground">{u.created_at}</td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-1">
                                            {can('users.edit') && <Button variant="ghost" size="icon" asChild><Link href={route('backend.users.edit', u.id)}><Pencil className="h-4 w-4" /></Link></Button>}
                                            {can('users.delete') && !u.is_self && <Button variant="ghost" size="icon" onClick={() => destroy(u)}><Trash2 className="h-4 w-4 text-red-600" /></Button>}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="flex flex-wrap gap-1">
                    {users.links.length > 3 && users.links.map((l, i) => (
                        <Link key={i} href={l.url ?? '#'} className={`rounded border px-3 py-1 text-xs ${l.active ? 'bg-primary text-primary-foreground' : ''} ${!l.url ? 'pointer-events-none opacity-40' : ''}`} dangerouslySetInnerHTML={{ __html: l.label }} />
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
