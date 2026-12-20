import { type PermissionGroup } from '@/components/permission-picker';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { RoleForm } from './role-form';

export default function RoleCreate({ permissionGroups }: { permissionGroups: PermissionGroup[] }) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Roles', href: '/backend/roles' }, { title: 'Create', href: '#' }]}>
            <Head title="Create Role" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Create Role</h1>
                <div className="max-w-4xl rounded-xl border p-6"><RoleForm permissionGroups={permissionGroups} /></div>
            </div>
        </AppLayout>
    );
}
