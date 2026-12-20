import { useCan } from '@/hooks/use-can';
import { FlashMessage } from '@/components/flash-message';
import Heading from '@/components/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { type VideoRecord } from './video-form';

interface Paginated { data: VideoRecord[]; links: { url: string | null; label: string; active: boolean }[] }

export default function VideosIndex({ videos, base, type }: { videos: Paginated; base: string; type: string }) {
    const can = useCan();
    const isShort = type === 'short';
    const noun = isShort ? 'Short' : 'Video';
    const destroy = (v: VideoRecord) => confirm(`Delete "${v.title}"?`) && router.delete(route(`backend.${base}.destroy`, v.id));
    return (
        <AppLayout breadcrumbs={[{ title: `${noun}s`, href: `/backend/${base}` }]}>
            <Head title={`${noun}s`} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Heading title={`${noun}s`} description={isShort ? 'YouTube Shorts shown in the শর্টস section' : 'YouTube videos shown in the ভিডিও গ্যালারি section'} />
                    {can('videos.create') && <Button asChild><Link href={route(`backend.${base}.create`)}><Plus className="mr-1 h-4 w-4" />Add {noun}</Link></Button>}
                </div>
                <FlashMessage />
                <div className="rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="border-b bg-muted/50 text-left">
                            <tr>{['Thumbnail', 'Title', 'Category', 'Status', ''].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr>
                        </thead>
                        <tbody>
                            {videos.data.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">No {noun.toLowerCase()}s yet.</td></tr>}
                            {videos.data.map((v) => (
                                <tr key={v.id} className="border-b last:border-0 hover:bg-muted/30">
                                    <td className="px-4 py-3"><img src={`https://img.youtube.com/vi/${v.youtube_id}/${isShort ? 'hqdefault' : 'default'}.jpg`} alt="" className={isShort ? 'h-14 w-8 rounded object-cover' : 'h-10 rounded'} /></td>
                                    <td className="px-4 py-3 font-medium">{v.title}</td>
                                    <td className="px-4 py-3">{v.category ?? '—'}</td>
                                    <td className="px-4 py-3 space-x-1">
                                        {v.is_active ? <Badge variant="secondary">Active</Badge> : <Badge variant="outline">Hidden</Badge>}
                                        {v.is_featured && <Badge>Featured</Badge>}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-1">
                                            {can('videos.edit') && <Button variant="ghost" size="icon" asChild><Link href={route(`backend.${base}.edit`, v.id)}><Pencil className="h-4 w-4" /></Link></Button>}
                                            {can('videos.delete') && <Button variant="ghost" size="icon" onClick={() => destroy(v)}><Trash2 className="h-4 w-4 text-red-600" /></Button>}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="flex flex-wrap gap-1">
                    {videos.links.length > 3 && videos.links.map((l, i) => (
                        <Link key={i} href={l.url ?? '#'} className={`rounded border px-3 py-1 text-xs ${l.active ? 'bg-primary text-primary-foreground' : ''} ${!l.url ? 'pointer-events-none opacity-40' : ''}`} dangerouslySetInnerHTML={{ __html: l.label }} />
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
