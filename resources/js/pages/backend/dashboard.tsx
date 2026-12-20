import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Eye, FileText, Megaphone, MessageSquare, MousePointerClick, Video } from 'lucide-react';
import { ReactNode } from 'react';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Dashboard', href: '/backend/dashboard' }];

interface Props {
    stats: {
        articles: { total: number; published: number; draft: number; today: number; views: number };
        comments: { pending: number; approved: number; spam: number; today: number };
        ads: { live: number; total: number; impressions: number; clicks: number; ctr: number };
        videos: { active: number; total: number };
        categories: number;
    };
    daily: { date: string; count: number }[];
    byCategory: { name: string; count: number }[];
    topArticles: { id: number; title: string; views: number; comments_count: number }[];
    recentArticles: { id: number; title: string; status: string; category_name: string; created_at: string }[];
    pendingComments: { id: number; name: string; body: string; article: { title: string } | null }[];
    topAds: { id: number; title: string; placement: string; impressions: number; clicks: number }[];
}

const n = (v: number) => v.toLocaleString();

function StatCard({ title, value, sub, icon, href }: { title: string; value: string; sub: ReactNode; icon: ReactNode; href: string }) {
    return (
        <Link href={href} className="rounded-xl border p-4 transition hover:bg-muted/40">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
                {title}
                {icon}
            </div>
            <div className="mt-2 text-3xl font-bold tabular-nums">{value}</div>
            <div className="mt-1 text-xs text-muted-foreground">{sub}</div>
        </Link>
    );
}

function Panel({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
    return (
        <section className="rounded-xl border">
            <div className="flex items-center justify-between border-b px-4 py-3">
                <h2 className="text-sm font-semibold">{title}</h2>
                {action}
            </div>
            <div className="p-4">{children}</div>
        </section>
    );
}

const Empty = ({ children }: { children: ReactNode }) => <p className="py-4 text-center text-sm text-muted-foreground">{children}</p>;

export default function Dashboard({ stats, daily, byCategory, topArticles, recentArticles, pendingComments, topAds }: Props) {
    const maxDaily = Math.max(1, ...daily.map((d) => d.count));
    const maxCat = Math.max(1, ...byCategory.map((c) => c.count));

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard title="Articles" value={n(stats.articles.total)} icon={<FileText className="h-4 w-4" />} href="/backend/articles"
                        sub={`${n(stats.articles.published)} published · ${n(stats.articles.draft)} draft · ${n(stats.articles.today)} today`} />
                    <StatCard title="Total views" value={n(stats.articles.views)} icon={<Eye className="h-4 w-4" />} href="/backend/articles"
                        sub={`${stats.categories} active categories`} />
                    <StatCard title="Comments to review" value={n(stats.comments.pending)} icon={<MessageSquare className="h-4 w-4" />} href="/backend/comments"
                        sub={`${n(stats.comments.approved)} approved · ${n(stats.comments.spam)} spam · ${n(stats.comments.today)} today`} />
                    <StatCard title="Live ads" value={`${n(stats.ads.live)} / ${n(stats.ads.total)}`} icon={<Megaphone className="h-4 w-4" />} href="/backend/ads"
                        sub={`${n(stats.ads.impressions)} views · ${n(stats.ads.clicks)} clicks · CTR ${stats.ads.ctr}%`} />
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <Panel title="Articles published – last 14 days">
                            <div className="flex h-40 items-end gap-1.5">
                                {daily.map((d) => (
                                    <div key={d.date} className="flex flex-1 flex-col items-center justify-end gap-1" title={`${d.date}: ${d.count}`}>
                                        <span className="text-[10px] text-muted-foreground">{d.count || ''}</span>
                                        <div className="w-full rounded-t bg-red-600/80" style={{ height: `${(d.count / maxDaily) * 100}%`, minHeight: d.count ? 4 : 1 }} />
                                        <span className="text-[10px] text-muted-foreground">{d.date.slice(8)}</span>
                                    </div>
                                ))}
                            </div>
                        </Panel>
                    </div>
                    <Panel title="Articles by category">
                        {byCategory.length === 0 ? <Empty>No categories.</Empty> : (
                            <ul className="space-y-2">
                                {byCategory.map((c) => (
                                    <li key={c.name} className="text-xs">
                                        <div className="mb-0.5 flex justify-between"><span>{c.name}</span><span className="tabular-nums">{c.count}</span></div>
                                        <div className="h-1.5 rounded bg-muted"><div className="h-full rounded bg-red-600" style={{ width: `${(c.count / maxCat) * 100}%` }} /></div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </Panel>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    <Panel title="Pending comments" action={<Button asChild variant="link" size="sm"><Link href="/backend/comments">Moderate</Link></Button>}>
                        {pendingComments.length === 0 ? <Empty>Nothing waiting for approval.</Empty> : (
                            <ul className="divide-y">
                                {pendingComments.map((c) => (
                                    <li key={c.id} className="flex items-start justify-between gap-3 py-2 text-sm">
                                        <div className="min-w-0">
                                            <div className="line-clamp-2"><strong>{c.name}:</strong> {c.body}</div>
                                            <div className="truncate text-xs text-muted-foreground">on {c.article?.title}</div>
                                        </div>
                                        <Button size="sm" variant="outline" onClick={() => router.patch(route('backend.comments.update', c.id), { status: 'approved' }, { preserveScroll: true })}>Approve</Button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </Panel>

                    <Panel title="Most viewed articles">
                        {topArticles.every((a) => a.views === 0) ? <Empty>Views will appear as readers open articles.</Empty> : (
                            <ul className="divide-y">
                                {topArticles.map((a) => (
                                    <li key={a.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                                        <Link href={route('backend.articles.edit', a.id)} className="line-clamp-1 hover:underline">{a.title}</Link>
                                        <span className="flex shrink-0 items-center gap-1 text-xs tabular-nums text-muted-foreground"><Eye className="h-3 w-3" />{n(a.views)}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </Panel>

                    <Panel title="Recent articles" action={<Button asChild variant="link" size="sm"><Link href="/backend/articles/create">New article</Link></Button>}>
                        {recentArticles.length === 0 ? <Empty>No articles yet.</Empty> : (
                            <ul className="divide-y">
                                {recentArticles.map((a) => (
                                    <li key={a.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                                        <Link href={route('backend.articles.edit', a.id)} className="line-clamp-1 hover:underline">{a.title}</Link>
                                        <span className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                                            {a.category_name}
                                            <Badge variant={a.status === 'published' ? 'secondary' : 'outline'}>{a.status}</Badge>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </Panel>

                    <Panel title="Ad performance" action={<Button asChild variant="link" size="sm"><Link href="/backend/ads">Manage</Link></Button>}>
                        {topAds.length === 0 ? <Empty>No ads yet.</Empty> : (
                            <ul className="divide-y">
                                {topAds.map((a) => (
                                    <li key={a.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                                        <span className="line-clamp-1">{a.title}</span>
                                        <span className="flex shrink-0 items-center gap-3 text-xs tabular-nums text-muted-foreground">
                                            <span className="flex items-center gap-1"><Eye className="h-3 w-3" />{n(a.impressions)}</span>
                                            <span className="flex items-center gap-1"><MousePointerClick className="h-3 w-3" />{n(a.clicks)}</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </Panel>
                </div>

                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Video className="h-3 w-3" /> {stats.videos.active} of {stats.videos.total} videos active
                </p>
            </div>
        </AppLayout>
    );
}
