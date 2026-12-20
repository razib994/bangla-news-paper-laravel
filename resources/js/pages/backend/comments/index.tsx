import { useCan } from '@/hooks/use-can';
import { FlashMessage } from '@/components/flash-message';
import Heading from '@/components/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Check, ShieldAlert, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface CommentRow {
    id: number;
    name: string;
    email: string | null;
    body: string;
    status: 'pending' | 'approved' | 'spam';
    created_at: string;
    article: { id: number; title: string; slug: string } | null;
}

interface Props {
    comments: { data: CommentRow[]; links: { url: string | null; label: string; active: boolean }[] };
    status: string;
    counts: Record<'pending' | 'approved' | 'spam', number>;
}

export default function CommentsIndex({ comments, status, counts }: Props) {
    const can = useCan();
    const [selected, setSelected] = useState<number[]>([]);
    const setStatus = (c: CommentRow, s: string) => router.patch(route('backend.comments.update', c.id), { status: s }, { preserveScroll: true });
    const remove = (c: CommentRow) => confirm('Delete this comment?') && router.delete(route('backend.comments.destroy', c.id), { preserveScroll: true });
    const bulk = (action: string) => {
        if (selected.length === 0) return;
        if (action === 'delete' && !confirm(`Delete ${selected.length} comments?`)) return;
        router.post(route('backend.comments.bulk'), { ids: selected, action }, { preserveScroll: true, onSuccess: () => setSelected([]) });
    };
    const toggle = (id: number) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

    return (
        <AppLayout breadcrumbs={[{ title: 'Comments', href: '/backend/comments' }]}>
            <Head title="Comments" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <Heading title="Comments" description="Moderate reader comments before they appear on the site" />
                <FlashMessage />
                <div className="flex flex-wrap items-center gap-2">
                    {(['pending', 'approved', 'spam', 'all'] as const).map((s) => (
                        <Button key={s} size="sm" variant={status === s ? 'default' : 'outline'} asChild>
                            <Link href={route('backend.comments.index', { status: s })}>
                                {s[0].toUpperCase() + s.slice(1)}{s !== 'all' && ` (${counts[s]})`}
                            </Link>
                        </Button>
                    ))}
                    {selected.length > 0 && (
                        <span className="ml-auto flex gap-2">
                            <Button size="sm" onClick={() => bulk('approved')}>Approve {selected.length}</Button>
                            <Button size="sm" variant="outline" onClick={() => bulk('spam')}>Spam</Button>
                            <Button size="sm" variant="destructive" onClick={() => bulk('delete')}>Delete</Button>
                        </span>
                    )}
                </div>
                <div className="rounded-xl border divide-y">
                    {comments.data.length === 0 && <p className="px-4 py-8 text-center text-muted-foreground">No comments here.</p>}
                    {comments.data.map((c) => (
                        <div key={c.id} className="flex gap-3 p-4">
                            <input type="checkbox" className="mt-1" checked={selected.includes(c.id)} onChange={() => toggle(c.id)} />
                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2 text-sm">
                                    <strong>{c.name}</strong>
                                    {c.email && <span className="text-muted-foreground">{c.email}</span>}
                                    <Badge variant={c.status === 'approved' ? 'default' : c.status === 'spam' ? 'destructive' : 'secondary'}>{c.status}</Badge>
                                    <span className="text-xs text-muted-foreground">{new Date(c.created_at).toLocaleString()}</span>
                                </div>
                                <p className="mt-1 whitespace-pre-line break-words text-sm">{c.body}</p>
                                {c.article && (
                                    <a href={`/article/${c.article.slug}`} target="_blank" rel="noreferrer" className="mt-1 block text-xs text-muted-foreground hover:underline">
                                        on: {c.article.title}
                                    </a>
                                )}
                            </div>
                            <div className="flex shrink-0 gap-1">
                                {can('comments.moderate') && c.status !== 'approved' && <Button size="icon" variant="ghost" title="Approve" onClick={() => setStatus(c, 'approved')}><Check className="h-4 w-4 text-emerald-600" /></Button>}
                                {can('comments.moderate') && c.status !== 'spam' && <Button size="icon" variant="ghost" title="Mark spam" onClick={() => setStatus(c, 'spam')}><ShieldAlert className="h-4 w-4 text-amber-600" /></Button>}
                                {can('comments.delete') && <Button size="icon" variant="ghost" title="Delete" onClick={() => remove(c)}><Trash2 className="h-4 w-4 text-red-600" /></Button>}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex flex-wrap gap-1">
                    {comments.links.length > 3 && comments.links.map((l, i) => (
                        <Link key={i} href={l.url ?? '#'} className={`rounded border px-3 py-1 text-xs ${l.active ? 'bg-primary text-primary-foreground' : ''} ${!l.url ? 'pointer-events-none opacity-40' : ''}`} dangerouslySetInnerHTML={{ __html: l.label }} />
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
