import { FlashMessage } from '@/components/flash-message';
import Heading from '@/components/heading';
import { type PermissionGroup } from '@/components/permission-picker';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { Lock } from 'lucide-react';
import { Fragment, useState } from 'react';

interface RoleCol { id: number; name: string; is_super: boolean; permissions: string[] }

export default function PermissionMatrix({ groups, roles }: { groups: PermissionGroup[]; roles: RoleCol[] }) {
    const [matrix, setMatrix] = useState<Record<number, string[]>>(() => Object.fromEntries(roles.map((r) => [r.id, [...r.permissions]])));
    const [saving, setSaving] = useState(false);
    const dirty = roles.some((r) => !r.is_super && [...matrix[r.id]].sort().join() !== [...r.permissions].sort().join());

    const set = (roleId: number, names: string[], on: boolean) =>
        setMatrix((m) => ({ ...m, [roleId]: on ? [...new Set([...m[roleId], ...names])] : m[roleId].filter((p) => !names.includes(p)) }));

    const save = () => {
        setSaving(true);
        const payload = Object.fromEntries(roles.filter((r) => !r.is_super).map((r) => [r.id, matrix[r.id]]));
        router.put(route('backend.permissions.update'), { matrix: payload }, { preserveScroll: true, onFinish: () => setSaving(false) });
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Roles', href: '/backend/roles' }, { title: 'Permission matrix', href: '#' }]}>
            <Head title="Permission matrix" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Heading title="Permission matrix" description="Tick what each role is allowed to do, then save" />
                    <Button onClick={save} disabled={!dirty || saving}>{saving ? 'Saving...' : dirty ? 'Save changes' : 'No changes'}</Button>
                </div>
                <FlashMessage />
                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="border-b bg-muted/50">
                            <tr>
                                <th className="px-4 py-3 text-left font-medium">Permission</th>
                                {roles.map((r) => (
                                    <th key={r.id} className="px-3 py-3 text-center font-medium whitespace-nowrap">
                                        <span className="inline-flex items-center gap-1">{r.is_super && <Lock className="h-3 w-3" />}{r.name}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {groups.map((g) => (
                                <Fragment key={g.key}>
                                    <tr className="border-b bg-muted/20">
                                        <td className="px-4 py-2 text-xs font-bold tracking-wide uppercase">{g.label}</td>
                                        {roles.map((r) => {
                                            const names = g.permissions.map((p) => p.name);
                                            const all = r.is_super || names.every((n) => matrix[r.id].includes(n));
                                            return (
                                                <td key={r.id} className="px-3 py-2 text-center">
                                                    <input type="checkbox" title="Toggle whole group" className="accent-red-600" checked={all} disabled={r.is_super} onChange={(e) => set(r.id, names, e.target.checked)} />
                                                </td>
                                            );
                                        })}
                                    </tr>
                                    {g.permissions.map((p) => (
                                        <tr key={p.name} className="border-b last:border-0 hover:bg-muted/30">
                                            <td className="px-4 py-2 pl-8 text-muted-foreground">{p.label}</td>
                                            {roles.map((r) => (
                                                <td key={r.id} className="px-3 py-2 text-center">
                                                    <input type="checkbox" className="accent-red-600" checked={r.is_super || matrix[r.id].includes(p.name)} disabled={r.is_super} onChange={(e) => set(r.id, [p.name], e.target.checked)} />
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="text-xs text-muted-foreground">Super Admin always has every permission. Users can also receive extra individual permissions from their user page.</p>
            </div>
        </AppLayout>
    );
}
