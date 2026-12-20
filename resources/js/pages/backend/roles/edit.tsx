import { type PermissionGroup } from '@/components/permission-picker';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { RoleForm, type RoleRecord } from './role-form';

export default function RoleEdit({ role, permissionGroups }: { role: RoleRecord; permissionGroups: PermissionGroup[] }) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Roles', href: '/backend/roles' }, { title: role.name, href: '#' }]}>
            <Head title={`Role: ${role.name}`} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">{role.is_super ? 'View' : 'Edit'} Role</h1>
                <div className="max-w-4xl rounded-xl border p-6"><RoleForm role={role} permissionGroups={permissionGroups} /></div>
            </div>
        </AppLayout>
    );
}
