import { CategoryForm } from '@/pages/backend/categories/category-form';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

interface CategoryEditProps {
    category: {
        id: number;
        name: string;
        label: string;
        label_bn?: string | null;
        sort_order?: number;
        is_active?: boolean;
    };
}

export default function CategoryEdit({ category }: CategoryEditProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Categories', href: '/backend/categories' },
        { title: category.label, href: `/backend/categories/${category.id}/edit` },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit: ${category.label}`} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Edit Category</h1>
                <div className="max-w-2xl rounded-xl border p-6">
                    <CategoryForm category={category} />
                </div>
            </div>
        </AppLayout>
    );
}
