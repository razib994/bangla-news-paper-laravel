import InputError from '@/components/input-error';
import { PermissionPicker, type PermissionGroup } from '@/components/permission-picker';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export interface RoleRecord {
    id: number;
    name: string;
    is_super: boolean;
    permissions: string[];
}

export function RoleForm({ role, permissionGroups }: { role?: RoleRecord | null; permissionGroups: PermissionGroup[] }) {
    const { data, setData, post, put, processing, errors } = useForm({
        name: role?.name ?? '',
        permissions: (role?.permissions ?? []) as string[],
    });
    const locked = !!role?.is_super;

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        role ? put(route('backend.roles.update', role.id)) : post(route('backend.roles.store'));
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            {locked && (
                <div className="rounded-md border border-amber-300 bg-amber-50 px-4 py-2 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
                    Super Admin always has every permission and cannot be changed.
                </div>
            )}
            <div className="grid max-w-md gap-2">
                <Label htmlFor="name">Role name</Label>
                <Input id="name" value={data.name} disabled={locked} onChange={(e) => setData('name', e.target.value)} required placeholder="e.g. Photo Desk" />
                <InputError message={errors.name} />
            </div>

            <div className="space-y-2">
                <Label>Permissions</Label>
                <PermissionPicker groups={permissionGroups} value={data.permissions} onChange={(v) => setData('permissions', v)} disabled={locked} />
                <InputError message={errors.permissions} />
            </div>

            <div className="flex items-center gap-3">
                {!locked && <Button type="submit" disabled={processing}>{processing ? 'Saving...' : role ? 'Update Role' : 'Create Role'}</Button>}
                <Button type="button" variant="outline" asChild><Link href={route('backend.roles.index')}>{locked ? 'Back' : 'Cancel'}</Link></Button>
            </div>
        </form>
    );
}
