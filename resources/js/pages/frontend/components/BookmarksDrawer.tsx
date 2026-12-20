import React from 'react';
import { X, Trash2, Bookmark, ArrowRight } from 'lucide-react';
import { NewsArticle } from '../../../types/news';

interface BookmarksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedArticles: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
  onRemoveBookmark: (id: string) => void;
  onClearAll: () => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  isOpen,
  onClose,
  savedArticles,
  onSelectArticle,
  onRemoveBookmark,
  onClearAll
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end">
      <div className="bg-white dark:bg-neutral-900 w-full max-w-md h-full shadow-2xl flex flex-col border-l border-neutral-200 dark:border-neutral-800 animate-in slide-in-from-right duration-200">

        {/* Header */}
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-red-600 fill-red-600" />
            <h3 className="font-bold text-base text-neutral-900 dark:text-white">
              সংরক্ষিত সংবাদসমূহ ({savedArticles.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 divide-y divide-neutral-100 dark:divide-neutral-800">
          {savedArticles.length === 0 ? (
            <div className="text-center py-16 text-neutral-400">
              <Bookmark className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm font-medium">কোনো সংরক্ষিত সংবাদ নেই।</p>
              <p className="text-xs mt-1">
                পছন্দের সংবাদের ওপর বুকমার্ক আইকনে ক্লিক করে সংরক্ষণ করুন।
              </p>
            </div>
          ) : (
            savedArticles.map((article) => (
              <div
                key={article.id}
                className="py-3 first:pt-0 flex items-start justify-between gap-3 group"
              >
                <div
                  onClick={() => {
                    onSelectArticle(article);
                    onClose();
                  }}
                  className="flex-1 cursor-pointer"
                >
                  <span className="text-[10px] text-red-600 font-bold block mb-1">
                    {article.categoryName} • {article.publishedAt}
                  </span>
                  <h4 className="text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200 group-hover:text-red-600 leading-snug">
                    {article.title}
                  </h4>
                </div>

                <button
                  onClick={() => onRemoveBookmark(article.id)}
                  className="text-neutral-400 hover:text-red-600 p-1 cursor-pointer transition"
                  title="মুছে ফেলুন"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {savedArticles.length > 0 && (
          <div className="p-3 border-t border-neutral-200 dark:border-neutral-800 flex justify-between items-center text-xs">
            <button
              onClick={onClearAll}
              className="text-red-600 hover:underline cursor-pointer"
            >
              সবগুলো মুছুন
            </button>
            <span className="text-neutral-400">
              লোকাল স্টোরেজে সংরক্ষিত
            </span>
          </div>
        )}

      </div>
    </div>
  );
};
