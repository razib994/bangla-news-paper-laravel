import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { NewsArticle } from './../../../types/news';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  articles?: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  articles: articlesProp,
  onSelectArticle
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [fetchedArticles, setFetchedArticles] = useState<NewsArticle[]>([]);

  useEffect(() => {
    if (isOpen && articlesProp === undefined && fetchedArticles.length === 0) {
      fetch('/api/articles?per_page=100')
        .then((r) => r.json())
        .then((d) => setFetchedArticles(d.data ?? []))
        .catch(() => {});
    }
  }, [isOpen, articlesProp, fetchedArticles.length]);

  const articles = articlesProp ?? fetchedArticles;

  if (!isOpen) return null;

  const filtered = articles.filter((a) => {
    const matchesCategory = selectedCategory === 'all' || a.category === selectedCategory;
    const matchesQuery =
      query.trim() === '' ||
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      (a.excerpt && a.excerpt.toLowerCase().includes(query.toLowerCase())) ||
      (a.kicker && a.kicker.toLowerCase().includes(query.toLowerCase()));

    return matchesCategory && matchesQuery;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-start justify-center p-4 pt-16">
      <div className="bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl border border-neutral-200 dark:border-neutral-800 flex flex-col max-h-[80vh]">

        {/* Search Input Bar */}
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-red-600 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="খবর খুঁজুন (যেমন: টার্মিনাল, ক্রিকেট, পুলিশ, আবহাওয়া)..."
            className="w-full bg-transparent text-base sm:text-lg focus:outline-hidden text-neutral-900 dark:text-white"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-neutral-400 hover:text-neutral-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 p-3 overflow-x-auto no-scrollbar border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-xs">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-full whitespace-nowrap cursor-pointer ${selectedCategory === 'all'
                ? 'bg-red-600 text-white font-bold'
                : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300'
              }`}
          >
            সকল খবর
          </button>
          {['national', 'politics', 'economy', 'sports', 'entertainment', 'country', 'tech'].map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`px-3 py-1 rounded-full whitespace-nowrap cursor-pointer ${selectedCategory === c
                  ? 'bg-red-600 text-white font-bold'
                  : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300'
                }`}
            >
              {c === 'national' ? 'জাতীয়' :
                c === 'politics' ? 'রাজনীতি' :
                  c === 'economy' ? 'অর্থনীতি' :
                    c === 'sports' ? 'খেলাধুলা' :
                      c === 'entertainment' ? 'বিনোদন' :
                        c === 'country' ? 'দেশজুড়ে' : 'তথ্যপ্রযুক্তি'}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-4 divide-y divide-neutral-100 dark:divide-neutral-800">
          {filtered.length === 0 ? (
            <div className="text-center py-10 text-neutral-500">
              <p className="text-sm">কোনো খবর খুঁজে পাওয়া যায়নি।</p>
              <p className="text-xs mt-1">অন্য কোনো শব্দ দিয়ে পুনরায় অনুসন্ধান করুন।</p>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelectArticle(item);
                  onClose();
                }}
                className="py-3 first:pt-0 group cursor-pointer flex items-start justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-red-600 font-bold mb-1">
                    <span>{item.categoryName}</span>
                    <span className="text-neutral-400 font-normal">• {item.publishedAt}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-neutral-900 dark:text-white group-hover:text-red-600 leading-snug">
                    {item.title}
                  </h4>
                  {item.excerpt && (
                    <p className="text-xs text-neutral-500 line-clamp-1 mt-1">
                      {item.excerpt}
                    </p>
                  )}
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-red-600 shrink-0 self-center" />
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
