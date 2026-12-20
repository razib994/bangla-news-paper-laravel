import { ArticleForm, CategoryOption } from '@/pages/backend/articles/article-form';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Articles', href: '/backend/articles' },
    { title: 'Create', href: '/backend/articles/create' },
];

export default function ArticleCreate({ categories, divisions }: { categories: CategoryOption[]; divisions: { key: string; name: string; en: string }[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Article" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Create Article</h1>
                <div className="max-w-4xl rounded-xl border p-6">
                    <ArticleForm categories={categories} divisions={divisions} />
                </div>
            </div>
        </AppLayout>
    );
}
