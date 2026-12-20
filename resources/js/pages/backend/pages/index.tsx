import Heading from '@/components/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Pages', href: '/backend/pages' }];

interface Row { id: number; slug: string; title: string; show_in_footer: boolean; is_active: boolean; sort_order: number }

export default function PagesIndex() {
    const { pages, flash } = usePage<{ pages: Row[]; flash?: { success?: string | null } }>().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Pages" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Heading title="Pages" description="About, Advertise, Privacy, Contact and other static pages" />
                    <Button asChild><Link href={route('backend.pages.create')}><Plus className="mr-1 h-4 w-4" />New Page</Link></Button>
                </div>
                {flash?.success && <div className="rounded-md border border-emerald-300 bg-emerald-50 px-4 py-2 text-sm text-emerald-800">{flash.success}</div>}
                <div className="rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="border-b bg-muted/50 text-left">
                            <tr>
                                <th className="px-4 py-3 font-medium">Order</th>
                                <th className="px-4 py-3 font-medium">Title</th>
                                <th className="px-4 py-3 font-medium">URL</th>
                                <th className="px-4 py-3 font-medium">Footer</th>
                                <th className="px-4 py-3 font-medium">Status</th>
                                <th className="px-4 py-3 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pages.length === 0 && <tr><td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">No pages yet.</td></tr>}
                            {pages.map((p) => (
                                <tr key={p.id} className="border-b last:border-0 hover:bg-muted/30">
                                    <td className="px-4 py-3 tabular-nums">{p.sort_order}</td>
                                    <td className="px-4 py-3 font-medium">{p.title}</td>
                                    <td className="px-4 py-3 text-muted-foreground">/page/{p.slug}</td>
                                    <td className="px-4 py-3">{p.show_in_footer ? <Badge variant="secondary">Yes</Badge> : <Badge variant="outline">No</Badge>}</td>
                                    <td className="px-4 py-3">{p.is_active ? <Badge variant="secondary">Published</Badge> : <Badge variant="outline">Hidden</Badge>}</td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-1">
                                            <Button variant="ghost" size="icon" asChild><a href={`/page/${p.slug}`} target="_blank" rel="noreferrer" title="View"><ExternalLink className="h-4 w-4" /></a></Button>
                                            <Button variant="ghost" size="icon" asChild><Link href={route('backend.pages.edit', p.id)} title="Edit"><Pencil className="h-4 w-4" /></Link></Button>
                                            <Button variant="ghost" size="icon" title="Delete" onClick={() => confirm(`Delete "${p.title}"?`) && router.delete(route('backend.pages.destroy', p.id))}><Trash2 className="h-4 w-4 text-red-600" /></Button>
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
