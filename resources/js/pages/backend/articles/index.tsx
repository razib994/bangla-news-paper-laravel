import { useCan } from '@/hooks/use-can';
import Heading from '@/components/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ExternalLink, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { FormEventHandler } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Articles', href: '/backend/articles' },
];

interface ArticleRow {
    id: number;
    slug: string;
    title: string;
    category: string;
    category_name: string;
    author: string | null;
    is_lead: boolean;
    is_top?: boolean;
    is_breaking: boolean;
    is_live: boolean;
    views: number;
    created_at: string;
}

interface PaginatorLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PageProps {
    articles: {
        data: ArticleRow[];
        links: PaginatorLink[];
        from: number | null;
        to: number | null;
        total: number;
    };
    filters: { q?: string; category?: string };
    categories: { name: string; label: string; label_bn?: string | null }[];
    flash?: { success?: string | null; error?: string | null };
    [key: string]: unknown;
}

export default function ArticlesIndex() {
    const can = useCan();
    const { articles, filters, categories, flash } = usePage<PageProps>().props;

    const applyFilters = (overrides: Record<string, string | undefined> = {}) => {
        router.get(route('backend.articles.index'), { ...filters, ...overrides }, { preserveState: true, replace: true });
    };

    const onSearch: FormEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault();
        const q = (e.currentTarget.elements.namedItem('q') as HTMLInputElement).value;
        applyFilters({ q: q || undefined });
    };

    const destroy = (article: ArticleRow) => {
        if (confirm(`Delete "${article.title}"?`)) {
            router.delete(route('backend.articles.destroy', article.id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Articles" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Heading title="Articles" description={`${articles.total} article(s) in database`} />
                    {can('articles.create') && (
                        <Button asChild>
                            <Link href={route('backend.articles.create')}><Plus className="mr-1 h-4 w-4" />New Article</Link>
                        </Button>
                    )}
                </div>

                {flash?.success && <div className="rounded-md border border-emerald-300 bg-emerald-50 px-4 py-2 text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">{flash.success}</div>}
                {flash?.error && <div className="rounded-md border border-red-300 bg-red-50 px-4 py-2 text-sm text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">{flash.error}</div>}

                <div className="flex flex-wrap items-center gap-3">
                    <form onSubmit={onSearch} className="flex items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input name="q" defaultValue={filters.q ?? ''} placeholder="Search title..." className="w-64 pl-8" />
                        </div>
                        <Button type="submit" variant="secondary">Search</Button>
                    </form>

                    <Select value={filters.category ?? 'all'} onValueChange={(v) => applyFilters({ category: v === 'all' ? undefined : v })}>
                        <SelectTrigger className="w-48"><SelectValue placeholder="All categories" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All categories</SelectItem>
                            {categories.map((c) => <SelectItem key={c.name} value={c.name}>{c.label_bn || c.label}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>

                <div className="rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="border-b bg-muted/50 text-left">
                            <tr>
                                <th className="px-4 py-3 font-medium">Title</th>
                                <th className="px-4 py-3 font-medium">Category</th>
                                <th className="px-4 py-3 font-medium">Flags</th>
                                <th className="px-4 py-3 font-medium">Views</th>
                                <th className="px-4 py-3 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {articles.data.length === 0 && (
                                <tr><td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">No articles found.</td></tr>
                            )}
                            {articles.data.map((a) => (
                                <tr key={a.id} className="border-b last:border-0 hover:bg-muted/30">
                                    <td className="max-w-md px-4 py-3">
                                        <Link href={route('backend.articles.edit', a.id)} className="font-medium hover:underline line-clamp-1">{a.title}</Link>
                                        <div className="text-xs text-muted-foreground">/{a.slug}</div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <Badge variant="secondary">{a.category_name || a.category}</Badge>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex gap-1">
                                            {a.is_top && <Badge className="bg-amber-500">First</Badge>}
                                            {a.is_lead && <Badge>Lead</Badge>}
                                            {a.is_breaking && <Badge variant="destructive">Breaking</Badge>}
                                            {a.is_live && <Badge variant="outline">Live</Badge>}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 tabular-nums">{a.views.toLocaleString()}</td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-1">
                                            <Button variant="ghost" size="icon" asChild>
                                                <Link href={`/article/${a.slug}`} target="_blank" title="View on site"><ExternalLink className="h-4 w-4" /></Link>
                                            </Button>
                                            {can('articles.edit') && (
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={route('backend.articles.edit', a.id)} title="Edit"><Pencil className="h-4 w-4" /></Link>
                                                </Button>
                                            )}
                                            {can('articles.delete') && (
                                                <Button variant="ghost" size="icon" onClick={() => destroy(a)} title="Delete">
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

                {articles.links.length > 3 && (
                    <div className="flex flex-wrap items-center gap-1 text-sm">
                        {articles.links.map((link, i) => (
                            link.url ? (
                                <Link
                                    key={i}
                                    href={link.url}
                                    preserveScroll
                                    className={`rounded-md border px-3 py-1 ${link.active ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ) : (
                                <span key={i} className="rounded-md border px-3 py-1 text-muted-foreground" dangerouslySetInnerHTML={{ __html: link.label }} />
                            )
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
