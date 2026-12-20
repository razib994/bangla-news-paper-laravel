import { CategoryForm } from '@/pages/backend/categories/category-form';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Categories', href: '/backend/categories' },
    { title: 'Create', href: '/backend/categories/create' },
];

export default function CategoryCreate() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Category" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Create Category</h1>
                <div className="max-w-2xl rounded-xl border p-6">
                    <CategoryForm />
                </div>
            </div>
        </AppLayout>
    );
}
