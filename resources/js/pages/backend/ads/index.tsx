import { useCan } from '@/hooks/use-can';
import { FlashMessage } from '@/components/flash-message';
import Heading from '@/components/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { type AdRecord } from './ad-form';

type Row = AdRecord & { clicks: number; impressions: number; is_live: boolean };

export default function AdsIndex({ ads, placements }: { ads: Row[]; placements: Record<string, string> }) {
    const can = useCan();
    const destroy = (a: Row) => confirm(`Delete ad "${a.title}"?`) && router.delete(route('backend.ads.destroy', a.id));
    const toggle = (a: Row) => router.put(route('backend.ads.update', a.id), { ...a, is_active: !a.is_active }, { preserveScroll: true });

    return (
        <AppLayout breadcrumbs={[{ title: 'Advertisements', href: '/backend/ads' }]}>
            <Head title="Advertisements" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Heading title="Advertisements" description="Manage banners shown on the public site" />
                    {can('ads.create') && <Button asChild><Link href={route('backend.ads.create')}><Plus className="mr-1 h-4 w-4" />New Ad</Link></Button>}
                </div>
                <FlashMessage />
                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="border-b bg-muted/50 text-left">
                            <tr>
                                {['Preview', 'Title', 'Placement', 'Schedule', 'Views', 'Clicks', 'CTR', 'Status', ''].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {ads.length === 0 && <tr><td colSpan={9} className="px-4 py-8 text-center text-muted-foreground">No ads yet.</td></tr>}
                            {ads.map((a) => (
                                <tr key={a.id} className="border-b last:border-0 hover:bg-muted/30">
                                    <td className="px-4 py-3">
                                        {a.image_src ? <img src={a.image_src} alt="" className="h-10 w-20 rounded object-cover" /> : <span className="inline-block h-10 w-20 rounded" style={{ background: a.bg_color ?? '#999' }} />}
                                    </td>
                                    <td className="px-4 py-3 font-medium">{a.title}</td>
                                    <td className="px-4 py-3">{placements[a.placement] ?? a.placement}</td>
                                    <td className="px-4 py-3 text-xs text-muted-foreground">{a.start_at ? a.start_at.slice(0, 10) : '—'} → {a.end_at ? a.end_at.slice(0, 10) : '∞'}</td>
                                    <td className="px-4 py-3 tabular-nums">{a.impressions}</td>
                                    <td className="px-4 py-3 tabular-nums">{a.clicks}</td>
                                    <td className="px-4 py-3 tabular-nums">{a.impressions ? ((a.clicks / a.impressions) * 100).toFixed(1) + '%' : '—'}</td>
                                    <td className="px-4 py-3">
                                        <button onClick={() => can('ads.edit') && toggle(a)} title={can('ads.edit') ? 'Toggle active' : undefined} disabled={!can('ads.edit')}>
                                            {a.is_live ? <Badge>Live</Badge> : a.is_active ? <Badge variant="outline">Scheduled/Expired</Badge> : <Badge variant="secondary">Paused</Badge>}
                                        </button>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-1">
                                            {can('ads.edit') && <Button variant="ghost" size="icon" asChild><Link href={route('backend.ads.edit', a.id)}><Pencil className="h-4 w-4" /></Link></Button>}
                                            {can('ads.delete') && <Button variant="ghost" size="icon" onClick={() => destroy(a)}><Trash2 className="h-4 w-4 text-red-600" /></Button>}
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
