import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export interface PageRecord {
    id: number;
    slug: string;
    title: string;
    body?: string | null;
    show_in_footer: boolean;
    is_active: boolean;
    sort_order: number;
}

export function PageForm({ page }: { page?: PageRecord | null }) {
    const { data, setData, post, put, processing, errors } = useForm({
        title: page?.title ?? '',
        slug: page?.slug ?? '',
        body: page?.body ?? '',
        sort_order: page?.sort_order ?? 0,
        show_in_footer: page?.show_in_footer ?? true,
        is_active: page?.is_active ?? true,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        if (page) put(route('backend.pages.update', page.id));
        else post(route('backend.pages.store'));
    };

    return (
        <form onSubmit={submit} className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                    <Label htmlFor="title">Title <span className="text-red-500">*</span></Label>
                    <Input id="title" value={data.title} onChange={(e) => setData('title', e.target.value)} required />
                    <InputError message={errors.title} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="slug">Slug (URL) <span className="text-red-500">*</span></Label>
                    <Input id="slug" value={data.slug} onChange={(e) => setData('slug', e.target.value)} placeholder="about" required />
                    <p className="text-xs text-muted-foreground">Page address: /page/{data.slug || 'slug'}</p>
                    <InputError message={errors.slug} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="sort_order">Footer order</Label>
                    <Input id="sort_order" type="number" min={0} value={data.sort_order} onChange={(e) => setData('sort_order', Number(e.target.value))} />
                    <InputError message={errors.sort_order} />
                </div>
            </div>

            <div className="grid gap-2">
                <Label htmlFor="body">Content</Label>
                <textarea
                    id="body"
                    rows={16}
                    value={data.body}
                    onChange={(e) => setData('body', e.target.value)}
                    className="flex min-h-20 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
                />
                <p className="text-xs text-muted-foreground">Start a line with <code>## </code> for a heading and <code>- </code> for bullet points. Blank line = new paragraph.</p>
                <InputError message={errors.body} />
            </div>

            <div className="flex flex-wrap gap-6">
                {([['show_in_footer', 'Show in footer'], ['is_active', 'Published']] as const).map(([k, label]) => (
                    <div key={k} className="flex items-center gap-2">
                        <Checkbox id={k} checked={data[k]} onCheckedChange={(v) => setData(k, v === true)} />
                        <Label htmlFor={k} className="font-normal">{label}</Label>
                    </div>
                ))}
            </div>

            <div className="flex items-center gap-3">
                <Button type="submit" disabled={processing}>{processing ? 'Saving...' : page ? 'Update Page' : 'Create Page'}</Button>
                <Button type="button" variant="outline" asChild><Link href={route('backend.pages.index')}>Cancel</Link></Button>
            </div>
        </form>
    );
}
