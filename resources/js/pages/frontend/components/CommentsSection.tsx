import { useForm, usePage } from '@inertiajs/react';
import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { PublicComment } from './../../../types/news';

interface CommentsSectionProps {
  slug: string;
  comments: PublicComment[];
}

const inputCls =
  'w-full rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-2 text-sm outline-none focus:border-red-500';

const CommentForm: React.FC<{ slug: string; parentId?: number; onDone?: () => void }> = ({ slug, parentId, onDone }) => {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: '',
    email: '',
    body: '',
    parent_id: parentId ?? null,
    website: '', // honeypot
  });
  const flash = usePage<{ flash?: { success?: string } }>().props.flash;
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    post(`/article/${slug}/comments`, {
      preserveScroll: true,
      onSuccess: () => {
        reset();
        setSent(true);
        onDone?.();
      },
    });
  };

  return (
    <form onSubmit={submit} className="space-y-2">
      {sent && flash?.success && (
        <div className="text-sm rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 px-3 py-2">
          {flash.success}
        </div>
      )}
      <div className="grid sm:grid-cols-2 gap-2">
        <div>
          <input className={inputCls} placeholder="আপনার নাম *" value={data.name} onChange={(e) => setData('name', e.target.value)} required maxLength={100} />
          {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
        </div>
        <div>
          <input className={inputCls} type="email" placeholder="ইমেইল (প্রকাশ করা হবে না)" value={data.email} onChange={(e) => setData('email', e.target.value)} />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
        </div>
      </div>
      <input
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        name="website"
        value={data.website}
        onChange={(e) => setData('website', e.target.value)}
      />
      <textarea className={inputCls} rows={parentId ? 2 : 4} placeholder="আপনার মন্তব্য লিখুন..." value={data.body} onChange={(e) => setData('body', e.target.value)} required maxLength={2000} />
      {errors.body && <p className="text-xs text-red-600">{errors.body}</p>}
      <button type="submit" disabled={processing} className="bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-sm font-bold px-4 py-2 rounded cursor-pointer">
        {processing ? 'পাঠানো হচ্ছে...' : 'মন্তব্য করুন'}
      </button>
    </form>
  );
};

const CommentItem: React.FC<{ c: PublicComment; slug: string; isReply?: boolean }> = ({ c, slug, isReply }) => {
  const [replying, setReplying] = useState(false);
  return (
    <div className={isReply ? 'ml-6 sm:ml-10 border-l-2 border-neutral-200 dark:border-neutral-800 pl-3' : ''}>
      <div className="flex items-center gap-2 text-xs">
        <span className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">
          {c.name.charAt(0).toUpperCase()}
        </span>
        <strong className="text-neutral-900 dark:text-white">{c.name}</strong>
        <span className="text-neutral-400">{c.createdAt}</span>
      </div>
      <p className="mt-1 text-sm text-neutral-800 dark:text-neutral-200 whitespace-pre-line break-words">{c.body}</p>
      {!isReply && (
        <button onClick={() => setReplying(!replying)} className="text-xs text-red-600 hover:underline mt-1 cursor-pointer">
          {replying ? 'বাতিল' : 'উত্তর দিন'}
        </button>
      )}
      {replying && (
        <div className="mt-2">
          <CommentForm slug={slug} parentId={c.id} onDone={() => setReplying(false)} />
        </div>
      )}
      {c.replies.length > 0 && (
        <div className="mt-3 space-y-3">
          {c.replies.map((r) => (
            <CommentItem key={r.id} c={r} slug={slug} isReply />
          ))}
        </div>
      )}
    </div>
  );
};

export const CommentsSection: React.FC<CommentsSectionProps> = ({ slug, comments }) => (
  <section id="comments" className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800">
    <h3 className="flex items-center gap-2 text-base font-bold text-neutral-900 dark:text-white mb-4">
      <MessageCircle className="w-5 h-5 text-red-600" />
      মন্তব্য ({comments.length})
    </h3>
    <div className="bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-4 mb-6">
      <CommentForm slug={slug} />
      <p className="text-[11px] text-neutral-500 mt-2">মন্তব্য অনুমোদনের পর প্রকাশিত হবে।</p>
    </div>
    {comments.length === 0 ? (
      <p className="text-sm text-neutral-500">এখনো কোনো মন্তব্য নেই। প্রথম মন্তব্যটি আপনিই করুন।</p>
    ) : (
      <div className="space-y-5">
        {comments.map((c) => (
          <CommentItem key={c.id} c={c} slug={slug} />
        ))}
      </div>
    )}
  </section>
);
