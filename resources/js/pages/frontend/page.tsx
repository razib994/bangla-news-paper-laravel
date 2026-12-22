import { useDarkMode } from '@/hooks/use-dark-mode';
import { Head, Link, router, usePage } from '@inertiajs/react';
import React, { useEffect, useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AdSlot } from './components/AdSlot';
import { SearchModal } from './components/SearchModal';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { LiveTvModal } from './components/LiveTvModal';

interface PageData { slug: string; title: string; body: string }

/** Tiny formatter: "## Heading", "- bullet", blank-line separated paragraphs. */
function renderBody(body: string) {
  const blocks = body.replace(/\r/g, '').split(/\n{2,}|\n(?=## )/);
  return blocks.map((raw, i) => {
    const block = raw.trim();
    if (!block) return null;
    if (block.startsWith('## ')) {
      const [first, ...rest] = block.split('\n');
      return (
        <div key={i}>
          <h2 className="text-xl font-extrabold text-neutral-900 dark:text-white mt-6 mb-2 pl-3 border-l-4 border-red-600">{first.slice(3)}</h2>
          {rest.length > 0 && renderBody(rest.join('\n'))}
        </div>
      );
    }
    const lines = block.split('\n');
    if (lines.every((l) => l.trim().startsWith('- '))) {
      return (
        <ul key={i} className="list-disc pl-6 space-y-1.5 my-3">
          {lines.map((l, j) => <li key={j}>{l.trim().slice(2)}</li>)}
        </ul>
      );
    }
    return <p key={i} className="my-3 leading-8">{block}</p>;
  });
}

export default function StaticPage({ page }: { page: PageData }) {
  const { site } = usePage().props as { site?: Record<string, string> };
  const s = site ?? {};
  const [darkMode, setDarkMode] = useDarkMode();
  const [language, setLanguage] = useState<'bn' | 'en'>('bn');
  const [searchOpen, setSearchOpen] = useState(false);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [liveTvOpen, setLiveTvOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <>
      <Head title={`${page.title} - ${s.site_name ?? ''}`} />
      <div className="min-h-screen bg-[#f4f5f7] dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-sans antialiased pb-14">
        <Header
          onSelectCategory={(id) => router.visit(id === 'all' ? '/' : `/category/${id}`)}
          activeCategory="all"
          onOpenSearch={() => setSearchOpen(true)}
          onOpenBookmarks={() => setBookmarksOpen(true)}
          bookmarksCount={0}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
          language={language}
          onToggleLanguage={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
          onOpenLiveTv={() => setLiveTvOpen(true)}
        />

        <main className="max-w-4xl mx-auto px-4 py-8">
          <nav className="text-xs text-neutral-500 mb-3">
            <Link href="/" className="hover:text-red-600">হোম</Link> <span className="mx-1">/</span> <span>{page.title}</span>
          </nav>
          <article className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-6 md:p-8">
            <h1 className="text-3xl font-black pb-3 mb-2 border-b-2 border-red-600">{page.title}</h1>
            <div className="text-neutral-800 dark:text-neutral-200 text-[15px]">{renderBody(page.body)}</div>

            {page.slug === 'contact' && (
              <div className="mt-6 grid gap-3 sm:grid-cols-3 text-sm">
                {s.address && (
                  <div className="flex gap-2 p-3 rounded border border-neutral-200 dark:border-neutral-800"><MapPin className="w-4 h-4 text-red-600 shrink-0 mt-0.5" /><span>{s.address}</span></div>
                )}
                {s.phone && (
                  <div className="flex gap-2 p-3 rounded border border-neutral-200 dark:border-neutral-800"><Phone className="w-4 h-4 text-red-600 shrink-0 mt-0.5" /><span>{s.phone}</span></div>
                )}
                {s.email && (
                  <a href={`mailto:${s.email}`} className="flex gap-2 p-3 rounded border border-neutral-200 dark:border-neutral-800 hover:border-red-500"><Mail className="w-4 h-4 text-red-600 shrink-0 mt-0.5" /><span>{s.email}</span></a>
                )}
              </div>
            )}
          </article>
        </main>

        <Footer onSelectCategory={(id) => router.visit(id === 'all' ? '/' : `/category/${id}`)} />
        <AdSlot placement="sticky_bottom" />
        <LiveTvModal isOpen={liveTvOpen} onClose={() => setLiveTvOpen(false)} />
        <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} articles={[]} onSelectArticle={(a) => router.visit(`/article/${a.id}`)} />
        <BookmarksDrawer isOpen={bookmarksOpen} onClose={() => setBookmarksOpen(false)} savedArticles={[]} onSelectArticle={(a) => router.visit(`/article/${a.id}`)} onRemoveBookmark={() => {}} onClearAll={() => {}} />
      </div>
    </>
  );
}
