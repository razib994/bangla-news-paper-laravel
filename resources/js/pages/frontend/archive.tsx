import { useDarkMode } from '@/hooks/use-dark-mode';
import { Head, Link, router, usePage } from '@inertiajs/react';
import React, { useEffect, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Clock, Search, X } from 'lucide-react';
import { NewsArticle } from './../../types/news';
import { toBengaliNumber } from './../../utils/bengaliNumbers';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AdSlot } from './components/AdSlot';
import { SearchModal } from './components/SearchModal';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { LiveTvModal } from './components/LiveTvModal';
import { NewsCalendar } from './components/NewsCalendar';

interface ArchiveProps {
  filters: { date: string | null; q: string; category: string; division: string; tag: string };
  tagName?: string | null;
  divisionName?: string | null;
  articles: NewsArticle[];
  pagination: { current_page: number; last_page: number; total: number };
}

const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];

function formatDate(d: string) {
  const [y, m, day] = d.split('-').map(Number);
  return `${toBengaliNumber(day)} ${MONTHS[m - 1]} ${toBengaliNumber(y)}`;
}

export default function Archive({ filters, articles, pagination, divisionName, tagName }: ArchiveProps) {
  const { categories = [], site } = usePage().props as { categories?: { id: string; name: string }[]; site?: { site_name: string } };
  const [darkMode, setDarkMode] = useDarkMode();
  const [language, setLanguage] = useState<'bn' | 'en'>('bn');
  const [searchOpen, setSearchOpen] = useState(false);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [liveTvOpen, setLiveTvOpen] = useState(false);
  const [savedArticles, setSavedArticles] = useState<NewsArticle[]>([]);
  const [q, setQ] = useState(filters.q);
  const [category, setCategory] = useState(filters.category);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const go = (params: Record<string, string | number | null | undefined>) => {
    const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null));
    router.get('/archive', clean as Record<string, string>, { preserveScroll: true });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    go({ date: filters.date, q: q.trim(), category, division: filters.division, tag: filters.tag });
  };

  const heading = tagName && !filters.date && !filters.q ? `#${tagName}` : divisionName && !filters.date && !filters.q ? `${divisionName} বিভাগের সংবাদ` : filters.date ? `${formatDate(filters.date)} -এর সংবাদ` : filters.q ? `"${filters.q}" -এর ফলাফল` : 'সংবাদ আর্কাইভ';

  return (
    <>
      <Head title={`সংবাদ আর্কাইভ - ${site?.site_name ?? ''}`} />
      <div className="min-h-screen bg-[#f4f5f7] dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-sans antialiased pb-14">
        <Header
          onSelectCategory={(id) => router.visit(id === 'all' ? '/' : `/category/${id}`)}
          activeCategory="all"
          onOpenSearch={() => setSearchOpen(true)}
          onOpenBookmarks={() => setBookmarksOpen(true)}
          bookmarksCount={savedArticles.length}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
          language={language}
          onToggleLanguage={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
          onOpenLiveTv={() => setLiveTvOpen(true)}
        />

        <main className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center gap-3 mb-5 pb-3 border-b-2 border-red-600">
            <CalendarDays className="w-6 h-6 text-red-600" />
            <h1 className="text-2xl font-black">{heading}</h1>
            <span className="text-xs text-neutral-500">মোট {toBengaliNumber(pagination.total)} টি সংবাদ</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Results */}
            <div className="lg:col-span-2 order-2 lg:order-1 space-y-4">
              {articles.length === 0 ? (
                <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-10 text-center text-neutral-500">
                  এই তারিখে বা অনুসন্ধানে কোনো সংবাদ পাওয়া যায়নি।
                </div>
              ) : (
                articles.map((a) => (
                  <Link
                    key={a.id}
                    href={`/article/${a.id}`}
                    className="group flex gap-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-red-500 rounded-lg p-3 transition"
                  >
                    {a.imageUrl && <img src={a.imageUrl} alt={a.title} className="w-28 sm:w-40 h-20 sm:h-24 object-cover rounded shrink-0" />}
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold text-red-600">{a.categoryName}</span>
                      <h3 className="font-bold text-sm sm:text-base group-hover:text-red-600 transition line-clamp-2">{a.title}</h3>
                      {a.excerpt && <p className="text-xs text-neutral-500 line-clamp-2 mt-1 hidden sm:block">{a.excerpt}</p>}
                      <div className="flex items-center gap-1 text-[10px] text-neutral-400 mt-1.5">
                        <Clock className="w-3 h-3" />
                        {a.publishedAt}
                      </div>
                    </div>
                  </Link>
                ))
              )}

              {pagination.last_page > 1 && (
                <div className="flex items-center justify-center gap-2 pt-4">
                  <button
                    onClick={() => go({ ...filters, page: pagination.current_page - 1 })}
                    disabled={pagination.current_page <= 1}
                    className="flex items-center gap-1 px-3 py-1.5 rounded border border-neutral-300 dark:border-neutral-700 text-xs font-semibold disabled:opacity-40 hover:border-red-600 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> পূর্ববর্তী
                  </button>
                  <span className="text-xs text-neutral-500 px-2">
                    পৃষ্ঠা {toBengaliNumber(pagination.current_page)} / {toBengaliNumber(pagination.last_page)}
                  </span>
                  <button
                    onClick={() => go({ ...filters, page: pagination.current_page + 1 })}
                    disabled={pagination.current_page >= pagination.last_page}
                    className="flex items-center gap-1 px-3 py-1.5 rounded border border-neutral-300 dark:border-neutral-700 text-xs font-semibold disabled:opacity-40 hover:border-red-600 cursor-pointer"
                  >
                    পরবর্তী <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Calendar + filters */}
            <aside className="order-1 lg:order-2 space-y-4">
              <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-4">
                <h3 className="text-sm font-bold pb-2 mb-3 border-b border-neutral-200 dark:border-neutral-800">তারিখ অনুযায়ী খুঁজুন</h3>
                <NewsCalendar selected={filters.date} extraParams={{ ...(filters.q && { q: filters.q }), ...(filters.category && { category: filters.category }), ...(filters.division && { division: filters.division }), ...(filters.tag && { tag: filters.tag }) }} />
                {filters.division && divisionName && (
                  <div className="mt-3 flex items-center justify-between rounded bg-red-50 dark:bg-red-950/30 px-3 py-1.5 text-xs">
                    <span className="font-semibold text-red-700 dark:text-red-300">বিভাগ: {divisionName}</span>
                    <button onClick={() => go({ date: filters.date, q: filters.q, category: filters.category, tag: filters.tag })} className="text-red-600 hover:underline cursor-pointer" aria-label="বিভাগ ফিল্টার মুছুন"><X className="w-3 h-3" /></button>
                  </div>
                )}
                {filters.date && (
                  <button onClick={() => go({ q: filters.q, category: filters.category, division: filters.division, tag: filters.tag })} className="mt-3 flex items-center gap-1 text-xs text-red-600 hover:underline cursor-pointer">
                    <X className="w-3 h-3" /> তারিখ ফিল্টার মুছুন
                  </button>
                )}
              </div>

              <form onSubmit={submit} className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-4 space-y-2">
                <h3 className="text-sm font-bold pb-2 mb-1 border-b border-neutral-200 dark:border-neutral-800">অনুসন্ধান</h3>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="শিরোনাম বা কিওয়ার্ড"
                  className="w-full rounded border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm outline-none focus:border-red-500"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-2 text-sm"
                >
                  <option value="">সব বিভাগ</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <button type="submit" className="w-full flex items-center justify-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-bold py-2 rounded cursor-pointer">
                  <Search className="w-4 h-4" /> খুঁজুন
                </button>
              </form>
              <AdSlot placement="category" />
            </aside>
          </div>
        </main>

        <Footer onSelectCategory={(id) => router.visit(id === 'all' ? '/' : `/category/${id}`)} />
        <AdSlot placement="sticky_bottom" />

        <LiveTvModal isOpen={liveTvOpen} onClose={() => setLiveTvOpen(false)} />
        <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} articles={articles} onSelectArticle={(a) => router.visit(`/article/${a.id}`)} />
        <BookmarksDrawer
          isOpen={bookmarksOpen}
          onClose={() => setBookmarksOpen(false)}
          savedArticles={savedArticles}
          onSelectArticle={(a) => router.visit(`/article/${a.id}`)}
          onRemoveBookmark={(id) => setSavedArticles((p) => p.filter((a) => a.id !== id))}
          onClearAll={() => setSavedArticles([])}
        />
      </div>
    </>
  );
}
