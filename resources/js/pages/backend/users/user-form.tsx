import InputError from '@/components/input-error';
import { PermissionPicker, type PermissionGroup } from '@/components/permission-picker';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export interface UserRecord {
    id: number;
    name: string;
    email: string;
    is_active: boolean;
    roles: string[];
    permissions: string[];
    is_self: boolean;
}
export interface RoleOption { name: string; permissions: string[] }

export function UserForm({ user, roles, permissionGroups }: { user?: UserRecord | null; roles: RoleOption[]; permissionGroups: PermissionGroup[] }) {
    const { data, setData, post, put, processing, errors } = useForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
        password: '',
        password_confirmation: '',
        is_active: user?.is_active ?? true,
        roles: (user?.roles ?? []) as string[],
        permissions: (user?.permissions ?? []) as string[],
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        user ? put(route('backend.users.update', user.id)) : post(route('backend.users.store'));
    };

    const fromRoles = [...new Set(roles.filter((r) => data.roles.includes(r.name)).flatMap((r) => r.permissions))];
    const toggleRole = (name: string, on: boolean) => setData('roles', on ? [...data.roles, name] : data.roles.filter((r) => r !== name));
    const err = errors as Record<string, string>;

    const field = (name: 'name' | 'email' | 'password' | 'password_confirmation', label: string, type = 'text', hint?: string) => (
        <div className="grid gap-2">
            <Label htmlFor={name}>{label}</Label>
            <Input id={name} type={type} value={data[name]} onChange={(e) => setData(name, e.target.value)} required={name === 'name' || name === 'email' || !user} autoComplete="off" />
            {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
            <InputError message={err[name]} />
        </div>
    );

    return (
        <form onSubmit={submit} className="space-y-8">
            <section className="space-y-4">
                <h2 className="font-semibold">Account</h2>
                <div className="grid gap-4 md:grid-cols-2">
                    {field('name', 'Full name')}
                    {field('email', 'Email', 'email')}
                    {field('password', user ? 'New password' : 'Password', 'password', user ? 'Leave blank to keep the current password. Minimum 8 characters.' : 'Minimum 8 characters.')}
                    {field('password_confirmation', 'Confirm password', 'password')}
                </div>
                <div className="flex items-center gap-2">
                    <Checkbox id="is_active" checked={data.is_active} disabled={user?.is_self} onCheckedChange={(v) => setData('is_active', v === true)} />
                    <Label htmlFor="is_active" className="font-normal">Active (inactive users cannot sign in){user?.is_self && ' – you cannot deactivate yourself'}</Label>
                </div>
                <InputError message={err.is_active} />
            </section>

            <section className="space-y-3">
                <h2 className="font-semibold">Roles</h2>
                <div className="flex flex-wrap gap-3">
                    {roles.map((r) => (
                        <label key={r.name} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${data.roles.includes(r.name) ? 'border-red-500 bg-red-50 dark:bg-red-950/30' : ''}`}>
                            <Checkbox checked={data.roles.includes(r.name)} onCheckedChange={(v) => toggleRole(r.name, v === true)} />
                            {r.name}
                            <span className="text-xs text-muted-foreground">({r.name === 'Super Admin' ? 'everything' : `${r.permissions.length} permissions`})</span>
                        </label>
                    ))}
                </div>
                <InputError message={err.roles} />
                <InputError message={err['roles.0']} />
            </section>

            {!data.roles.includes('Super Admin') && (
                <section className="space-y-3">
                    <div>
                        <h2 className="font-semibold">Extra permissions</h2>
                        <p className="text-xs text-muted-foreground">Optional. Permissions this user gets on top of their roles (ticked and locked ones come from a role).</p>
                    </div>
                    <PermissionPicker groups={permissionGroups} value={data.permissions} onChange={(v) => setData('permissions', v)} inherited={fromRoles} />
                </section>
            )}

            <div className="flex items-center gap-3">
                <Button type="submit" disabled={processing}>{processing ? 'Saving...' : user ? 'Update User' : 'Create User'}</Button>
                <Button type="button" variant="outline" asChild><Link href={route('backend.users.index')}>Cancel</Link></Button>
            </div>
        </form>
    );
}
