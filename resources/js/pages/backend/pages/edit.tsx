import { PageForm, type PageRecord } from '@/pages/backend/pages/page-form';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Pages', href: '/backend/pages' },
    { title: 'Edit Page', href: '#' },
];

export default function PageEdit({ page }: { page: PageRecord }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Page" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Edit Page</h1>
                <div className="max-w-4xl rounded-xl border p-6">
                    <PageForm page={page} />
                </div>
            </div>
        </AppLayout>
    );
}
