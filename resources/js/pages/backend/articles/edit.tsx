import { ArticleForm, CategoryOption } from '@/pages/backend/articles/article-form';
import { BackendArticle } from '@/pages/backend/articles/article-form-data';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

interface ArticleEditProps {
    article: BackendArticle;
    categories: CategoryOption[];
    divisions: { key: string; name: string; en: string }[];
}

export default function ArticleEdit({ article, categories, divisions }: ArticleEditProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Articles', href: '/backend/articles' },
        { title: article.title ?? 'Article', href: `/backend/articles/${article.id}/edit` },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit: ${article.title}`} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Edit Article</h1>
                <div className="max-w-4xl rounded-xl border p-6">
                    <ArticleForm article={article} categories={categories} divisions={divisions} />
                </div>
            </div>
        </AppLayout>
    );
}
