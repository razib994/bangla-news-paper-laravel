import { FlashMessage } from '@/components/flash-message';
import Heading from '@/components/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Grid3x3, Pencil, Plus, ShieldCheck, Trash2 } from 'lucide-react';

interface Row { id: number; name: string; users_count: number; permissions_count: number; is_super: boolean }

export default function RolesIndex({ roles, total }: { roles: Row[]; total: number }) {
    const destroy = (r: Row) => confirm(`Delete role "${r.name}"?`) && router.delete(route('backend.roles.destroy', r.id));
    return (
        <AppLayout breadcrumbs={[{ title: 'Roles', href: '/backend/roles' }]}>
            <Head title="Roles" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Heading title="Roles" description="Group permissions into roles, then give roles to users" />
                    <div className="flex gap-2">
                        <Button variant="outline" asChild><Link href={route('backend.permissions.index')}><Grid3x3 className="mr-1 h-4 w-4" />Permission matrix</Link></Button>
                        <Button asChild><Link href={route('backend.roles.create')}><Plus className="mr-1 h-4 w-4" />New Role</Link></Button>
                    </div>
                </div>
                <FlashMessage />
                <div className="rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="border-b bg-muted/50 text-left">
                            <tr>{['Role', 'Permissions', 'Users', ''].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr>
                        </thead>
                        <tbody>
                            {roles.map((r) => (
                                <tr key={r.id} className="border-b last:border-0 hover:bg-muted/30">
                                    <td className="px-4 py-3 font-medium">
                                        <span className="flex items-center gap-2">
                                            {r.is_super && <ShieldCheck className="h-4 w-4 text-red-600" />}
                                            {r.name}
                                            {r.is_super && <Badge variant="outline">system</Badge>}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 tabular-nums">{r.permissions_count} / {total}</td>
                                    <td className="px-4 py-3 tabular-nums">{r.users_count}</td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-1">
                                            <Button variant="ghost" size="icon" asChild title={r.is_super ? 'View' : 'Edit'}><Link href={route('backend.roles.edit', r.id)}><Pencil className="h-4 w-4" /></Link></Button>
                                            {!r.is_super && <Button variant="ghost" size="icon" onClick={() => destroy(r)} title="Delete"><Trash2 className="h-4 w-4 text-red-600" /></Button>}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
