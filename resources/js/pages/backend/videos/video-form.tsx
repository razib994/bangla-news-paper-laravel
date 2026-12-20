import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export interface VideoRecord {
    id: number;
    title: string;
    youtube_url: string;
    youtube_id: string;
    category?: string | null;
    duration?: string | null;
    published_at?: string | null;
    is_featured: boolean;
    is_active: boolean;
}

export function ytId(url: string): string | null {
    const m = url.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : /^[A-Za-z0-9_-]{11}$/.test(url.trim()) ? url.trim() : null;
}

export function VideoForm({ video, base = 'videos', type = 'video' }: { video?: VideoRecord | null; base?: string; type?: string }) {
    const noun = type === 'short' ? 'Short' : 'Video';
    const { data, setData, post, put, processing, errors } = useForm({
        title: video?.title ?? '',
        youtube_url: video?.youtube_url ?? '',
        category: video?.category ?? '',
        duration: video?.duration ?? '',
        published_at: video?.published_at ? video.published_at.slice(0, 16) : '',
        is_featured: video?.is_featured ?? false,
        is_active: video?.is_active ?? true,
    });
    const id = ytId(data.youtube_url);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        video ? put(route(`backend.${base}.update`, video.id)) : post(route(`backend.${base}.store`));
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-2 md:col-span-2">
                    <Label htmlFor="title">Title *</Label>
                    <Input id="title" value={data.title} onChange={(e) => setData('title', e.target.value)} required />
                    <InputError message={errors.title} />
                </div>
                <div className="grid gap-2 md:col-span-2">
                    <Label htmlFor="youtube_url">YouTube link *</Label>
                    <Input id="youtube_url" value={data.youtube_url} onChange={(e) => setData('youtube_url', e.target.value)} placeholder={type === 'short' ? 'https://www.youtube.com/shorts/…' : 'https://www.youtube.com/watch?v=… or https://youtu.be/…'} required />
                    <InputError message={errors.youtube_url} />
                    {id && <img src={`https://img.youtube.com/vi/${id}/${type === 'short' ? 'hqdefault' : 'mqdefault'}.jpg`} alt="" className={`rounded border object-cover ${type === 'short' ? 'aspect-[9/16] w-32' : 'w-60'}`} />}
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="category">Category label</Label>
                    <Input id="category" value={data.category} onChange={(e) => setData('category', e.target.value)} placeholder="বিশেষ প্রতিবেদন" />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="duration">Duration</Label>
                    <Input id="duration" value={data.duration} onChange={(e) => setData('duration', e.target.value)} placeholder="৫:৩০" />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="published_at">Published at</Label>
                    <Input id="published_at" type="datetime-local" value={data.published_at} onChange={(e) => setData('published_at', e.target.value)} />
                    <InputError message={errors.published_at} />
                </div>
            </div>
            <div className="flex gap-6">
                {([['is_featured', 'Featured (shown first)'], ['is_active', 'Active']] as const).map(([k, l]) => (
                    <div key={k} className="flex items-center gap-2">
                        <Checkbox id={k} checked={data[k]} onCheckedChange={(v) => setData(k, v === true)} />
                        <Label htmlFor={k} className="font-normal">{l}</Label>
                    </div>
                ))}
            </div>
            <div className="flex items-center gap-3">
                <Button type="submit" disabled={processing}>{processing ? 'Saving...' : video ? `Update ${noun}` : `Add ${noun}`}</Button>
                <Button type="button" variant="outline" asChild><Link href={route(`backend.${base}.index`)}>Cancel</Link></Button>
            </div>
        </form>
    );
}
