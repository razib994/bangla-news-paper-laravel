import { useDarkMode } from '@/hooks/use-dark-mode';
import { Head, Link, router, usePage } from '@inertiajs/react';
import React, { useEffect, useState } from 'react';
import { Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { NewsArticle } from './../../types/news';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AdSlot } from './components/AdSlot';
import { SearchModal } from './components/SearchModal';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { LiveTvModal } from './components/LiveTvModal';
import { ScrollReveal } from './components/ScrollReveal';

interface CategoryInfo {
  name: string;
  label: string;
  label_bn: string;
}

interface CategoryProps {
  category: CategoryInfo;
  articles: NewsArticle[];
  pagination: { current_page: number; last_page: number; total: number };
  latestArticles: NewsArticle[];
}


export default function CategoryPage({ category, articles, pagination, latestArticles }: CategoryProps) {
  const { site } = usePage<{ site?: { site_name: string } }>().props;
  const activeCategory = category.name;
  const [darkMode, setDarkMode] = useDarkMode();
  const [language, setLanguage] = useState<'bn' | 'en'>('bn');
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [bookmarksOpen, setBookmarksOpen] = useState<boolean>(false);
  const [liveTvOpen, setLiveTvOpen] = useState<boolean>(false);
  const [savedArticles, setSavedArticles] = useState<NewsArticle[]>([]);

  const toBanglaNumber = (num: number) => {
    const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return num.toString().split('').map(d => banglaDigits[parseInt(d)] || d).join('');
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const handleSelectArticle = (a: NewsArticle) => {
    router.visit(`/article/${a.id}`);
  };

  const handleSelectCategory = (catId: string) => {
    router.visit(catId === 'all' ? '/' : `/category/${catId}`);
  };

  const handleRemoveBookmark = (id: string) => {
    setSavedArticles((prev) => prev.filter((a) => a.id !== id));
  };

  const goToPage = (page: number) => {
    router.get(`/category/${category.name}`, { page }, { preserveState: true, preserveScroll: true });
  };

  const [lead, ...rest] = articles;

  const ArticleCard: React.FC<{ article: NewsArticle; large?: boolean }> = ({ article, large }) => (
    <Link
      href={`/article/${article.id}`}
      className={`group block bg-white dark:bg-neutral-900 rounded-lg overflow-hidden border border-neutral-200 dark:border-neutral-800 hover:border-red-500 transition cursor-pointer ${large ? '' : ''}`}
    >
      {article.imageUrl && (
        <div className={`overflow-hidden bg-neutral-100 dark:bg-neutral-800 ${large ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}>
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-3">
        <span className="text-[10px] font-bold text-red-600 uppercase tracking-wide">{article.categoryName}</span>
        <h3 className={`font-bold text-neutral-900 dark:text-white mt-1 group-hover:text-red-600 transition line-clamp-3 ${large ? 'text-lg sm:text-xl' : 'text-sm'}`}>
          {article.title}
        </h3>
        {article.excerpt && large && (
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1.5 line-clamp-2">{article.excerpt}</p>
        )}
        <div className="flex items-center gap-1 text-[10px] text-neutral-400 mt-2">
          <Clock className="w-3 h-3" />
          <span>{article.publishedAt}</span>
        </div>
      </div>
    </Link>
  );

  return (
    <>
      <Head>
        <title>{`${category.label_bn} - ${site?.site_name ?? ''}`}</title>
      </Head>
      <div className="min-h-screen bg-[#f4f5f7] dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-sans antialiased pb-14">
        <Header
          onSelectCategory={handleSelectCategory}
          activeCategory={activeCategory}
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
          {/* Category heading */}
          <div className="flex items-center gap-3 mb-5 pb-3 border-b-2 border-red-600">
            <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white">
              {category.label_bn}
            </h1>
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              মোট {toBanglaNumber(pagination.total)} টি সংবাদ
            </span>
          </div>

          {articles.length === 0 ? (
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-10 text-center text-neutral-500 dark:text-neutral-400">
              এই বিভাগে এখনো কোনো সংবাদ নেই।
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Article list */}
              <div className="lg:col-span-2 space-y-4">
                {lead && (
                  <ScrollReveal>
                    <ArticleCard article={lead} large />
                  </ScrollReveal>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {rest.map((a, i) => (
                    <ScrollReveal key={a.id} delay={Math.min(i, 8) * 60}>
                      <ArticleCard article={a} />
                    </ScrollReveal>
                  ))}
                </div>

                {/* Pagination */}
                {pagination.last_page > 1 && (
                  <div className="flex items-center justify-center gap-2 pt-4">
                    <button
                      onClick={() => goToPage(pagination.current_page - 1)}
                      disabled={pagination.current_page <= 1}
                      className="flex items-center gap-1 px-3 py-1.5 rounded border border-neutral-300 dark:border-neutral-700 text-xs font-semibold disabled:opacity-40 hover:border-red-600 hover:text-red-600 transition cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      পূর্ববর্তী
                    </button>
                    <span className="text-xs text-neutral-500 px-2">
                      পৃষ্ঠা {pagination.current_page} / {pagination.last_page}
                    </span>
                    <button
                      onClick={() => goToPage(pagination.current_page + 1)}
                      disabled={pagination.current_page >= pagination.last_page}
                      className="flex items-center gap-1 px-3 py-1.5 rounded border border-neutral-300 dark:border-neutral-700 text-xs font-semibold disabled:opacity-40 hover:border-red-600 hover:text-red-600 transition cursor-pointer"
                    >
                      পরবর্তী
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Latest sidebar */}
              <ScrollReveal delay={200} className="space-y-4">
                <aside className="space-y-4">
                  <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-4">
                    <h3 className="text-sm font-bold text-neutral-900 dark:text-white pb-2 mb-3 border-b border-neutral-200 dark:border-neutral-800">
                      সর্বশেষ সংবাদ
                    </h3>
                    <div className="space-y-3">
                      {latestArticles.map((a) => (
                        <button
                          key={a.id}
                          onClick={() => handleSelectArticle(a)}
                          className="flex gap-3 w-full text-left group cursor-pointer"
                        >
                          {a.imageUrl && (
                            <img src={a.imageUrl} alt={a.title} className="w-20 h-14 object-cover rounded shrink-0" />
                          )}
                          <div>
                            <h4 className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 line-clamp-2 group-hover:text-red-600 transition">
                              {a.title}
                            </h4>
                            <span className="text-[10px] text-neutral-400 mt-1 block">{a.publishedAt}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  <AdSlot placement="category" />
                </aside>
              </ScrollReveal>
            </div>
          )}
        </main>

        <Footer onSelectCategory={handleSelectCategory} />
        <AdSlot placement="sticky_bottom" />

        <LiveTvModal isOpen={liveTvOpen} onClose={() => setLiveTvOpen(false)} />
        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          articles={latestArticles}
          onSelectArticle={handleSelectArticle}
        />
        <BookmarksDrawer
          isOpen={bookmarksOpen}
          onClose={() => setBookmarksOpen(false)}
          savedArticles={savedArticles}
          onSelectArticle={handleSelectArticle}
          onRemoveBookmark={handleRemoveBookmark}
          onClearAll={() => setSavedArticles([])}
        />
      </div>
    </>
  );
}
