import { type PermissionGroup } from '@/components/permission-picker';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { UserForm, type RoleOption, type UserRecord } from './user-form';

export default function UserEdit({ user, roles, permissionGroups }: { user: UserRecord; roles: RoleOption[]; permissionGroups: PermissionGroup[] }) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Users', href: '/backend/users' }, { title: user.name, href: '#' }]}>
            <Head title={`Edit ${user.name}`} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Edit User</h1>
                <div className="max-w-4xl rounded-xl border p-6"><UserForm user={user} roles={roles} permissionGroups={permissionGroups} /></div>
            </div>
        </AppLayout>
    );
}
