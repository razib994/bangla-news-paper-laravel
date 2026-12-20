import { type PermissionGroup } from '@/components/permission-picker';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { UserForm, type RoleOption } from './user-form';

export default function UserCreate({ roles, permissionGroups }: { roles: RoleOption[]; permissionGroups: PermissionGroup[] }) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Users', href: '/backend/users' }, { title: 'Create', href: '#' }]}>
            <Head title="Create User" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Create User</h1>
                <div className="max-w-4xl rounded-xl border p-6"><UserForm roles={roles} permissionGroups={permissionGroups} /></div>
            </div>
        </AppLayout>
    );
}
