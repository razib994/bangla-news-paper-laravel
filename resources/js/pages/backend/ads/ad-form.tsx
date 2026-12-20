import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export interface AdRecord {
    id: number;
    title: string;
    placement: string;
    type: 'image' | 'text';
    image_src?: string | null;
    image_url?: string | null;
    headline?: string | null;
    description?: string | null;
    cta_label?: string | null;
    bg_color?: string | null;
    link_url?: string | null;
    start_at?: string | null;
    end_at?: string | null;
    sort_order?: number;
    is_active?: boolean;
}

const selectCls = 'h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm';
const toLocal = (v?: string | null) => (v ? v.slice(0, 16) : '');

export function AdForm({ ad, placements }: { ad?: AdRecord | null; placements: Record<string, string> }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: ad ? 'put' : 'post',
        title: ad?.title ?? '',
        placement: ad?.placement ?? Object.keys(placements)[0],
        type: ad?.type ?? 'image',
        image: null as File | null,
        image_url: ad?.image_url ?? '',
        remove_image: false as boolean,
        headline: ad?.headline ?? '',
        description: ad?.description ?? '',
        cta_label: ad?.cta_label ?? '',
        bg_color: ad?.bg_color ?? '#1e3a8a',
        link_url: ad?.link_url ?? '',
        start_at: toLocal(ad?.start_at),
        end_at: toLocal(ad?.end_at),
        sort_order: ad?.sort_order ?? 0,
        is_active: ad?.is_active ?? true,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        // multipart + method spoofing: file uploads don't work with a real PUT
        post(ad ? route('backend.ads.update', ad.id) : route('backend.ads.store'), { forceFormData: true });
    };

    const text = (name: keyof typeof data, label: string, type = 'text', hint?: string) => (
        <div className="grid gap-2">
            <Label htmlFor={name}>{label}</Label>
            <Input id={name} type={type} value={(data[name] as string | number) ?? ''} onChange={(e) => setData(name, e.target.value as never)} />
            {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
            <InputError message={errors[name as keyof typeof errors]} />
        </div>
    );

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">{text('title', 'Internal title (advertiser / campaign)')}</div>
                <div className="grid gap-2">
                    <Label htmlFor="placement">Placement</Label>
                    <select id="placement" className={selectCls} value={data.placement} onChange={(e) => setData('placement', e.target.value)}>
                        {Object.entries(placements).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                    </select>
                    <InputError message={errors.placement} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="type">Type</Label>
                    <select id="type" className={selectCls} value={data.type} onChange={(e) => setData('type', e.target.value as 'image' | 'text')}>
                        <option value="image">Image banner</option>
                        <option value="text">Text banner</option>
                    </select>
                </div>
            </div>

            {data.type === 'image' ? (
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="grid gap-2">
                        <Label htmlFor="image">Banner image (max 4 MB)</Label>
                        <Input id="image" type="file" accept="image/*" onChange={(e) => setData('image', e.target.files?.[0] ?? null)} />
                        <InputError message={errors.image} />
                        {ad?.image_src && !data.remove_image && <img src={ad.image_src} alt="" className="max-h-24 rounded border object-contain" />}
                        {ad?.image_src && (
                            <div className="flex items-center gap-2">
                                <Checkbox id="remove_image" checked={data.remove_image} onCheckedChange={(v) => setData('remove_image', v === true)} />
                                <Label htmlFor="remove_image" className="font-normal">Remove uploaded image</Label>
                            </div>
                        )}
                    </div>
                    {text('image_url', '…or external image URL', 'url')}
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2">
                    {text('headline', 'Headline')}
                    {text('cta_label', 'Button label')}
                    <div className="md:col-span-2">{text('description', 'Description')}</div>
                    {text('bg_color', 'Background colour', 'color')}
                </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">{text('link_url', 'Destination link', 'url', 'Clicks are counted, then the visitor is redirected here.')}</div>
                {text('start_at', 'Start (optional)', 'datetime-local')}
                {text('end_at', 'End (optional)', 'datetime-local')}
                {text('sort_order', 'Sort order (lower first)', 'number')}
            </div>

            <div className="flex items-center gap-2">
                <Checkbox id="is_active" checked={data.is_active} onCheckedChange={(v) => setData('is_active', v === true)} />
                <Label htmlFor="is_active" className="font-normal">Active</Label>
            </div>

            <div className="flex items-center gap-3">
                <Button type="submit" disabled={processing}>{processing ? 'Saving...' : ad ? 'Update Ad' : 'Create Ad'}</Button>
                <Button type="button" variant="outline" asChild><Link href={route('backend.ads.index')}>Cancel</Link></Button>
            </div>
        </form>
    );
}
