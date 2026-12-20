import { useCan } from '@/hooks/use-can';
import Heading from '@/components/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Categories', href: '/backend/categories' },
];

interface CategoryRow {
    id: number;
    name: string;
    label: string;
    label_bn: string | null;
    sort_order: number;
    is_active: boolean;
    articles_count: number;
}

interface PageProps {
    categories: CategoryRow[];
    flash?: { success?: string | null; error?: string | null };
    [key: string]: unknown;
}

export default function CategoriesIndex() {
    const can = useCan();
    const { categories, flash } = usePage<PageProps>().props;

    const destroy = (c: CategoryRow) => {
        if (confirm(`Delete category "${c.label}"?`)) {
            router.delete(route('backend.categories.destroy', c.id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Categories" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Heading title="Categories" description={`${categories.length} categor${categories.length === 1 ? 'y' : 'ies'}`} />
                    {can('categories.create') && (
                        <Button asChild>
                            <Link href={route('backend.categories.create')}><Plus className="mr-1 h-4 w-4" />New Category</Link>
                        </Button>
                    )}
                </div>

                {flash?.success && <div className="rounded-md border border-emerald-300 bg-emerald-50 px-4 py-2 text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">{flash.success}</div>}
                {flash?.error && <div className="rounded-md border border-red-300 bg-red-50 px-4 py-2 text-sm text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">{flash.error}</div>}

                <div className="rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="border-b bg-muted/50 text-left">
                            <tr>
                                <th className="px-4 py-3 font-medium">Order</th>
                                <th className="px-4 py-3 font-medium">Name</th>
                                <th className="px-4 py-3 font-medium">বাংলা Label</th>
                                <th className="px-4 py-3 font-medium">Articles</th>
                                <th className="px-4 py-3 font-medium">Status</th>
                                <th className="px-4 py-3 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.length === 0 && (
                                <tr><td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">No categories yet.</td></tr>
                            )}
                            {categories.map((c) => (
                                <tr key={c.id} className="border-b last:border-0 hover:bg-muted/30">
                                    <td className="px-4 py-3 tabular-nums">{c.sort_order}</td>
                                    <td className="px-4 py-3 font-medium">{c.name}</td>
                                    <td className="px-4 py-3">{c.label_bn || c.label}</td>
                                    <td className="px-4 py-3 tabular-nums">{c.articles_count}</td>
                                    <td className="px-4 py-3">
                                        {c.is_active ? <Badge variant="secondary">Active</Badge> : <Badge variant="outline">Inactive</Badge>}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-1">
                                            {can('categories.edit') && (
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={route('backend.categories.edit', c.id)} title="Edit"><Pencil className="h-4 w-4" /></Link>
                                                </Button>
                                            )}
                                            {can('categories.delete') && (
                                                <Button variant="ghost" size="icon" onClick={() => destroy(c)} title="Delete">
                                                    <Trash2 className="h-4 w-4 text-red-600" />
                                                </Button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
