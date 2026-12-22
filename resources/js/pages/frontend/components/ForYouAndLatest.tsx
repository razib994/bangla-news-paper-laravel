import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Clock, TrendingUp, Sparkles, Shield } from 'lucide-react';
import { NewsArticle } from './../../../types/news';
import { forYouStories as staticForYou, latestBreakingList as staticLatest } from './../../../newsData';

interface ForYouAndLatestProps {
  onSelectArticle: (article: NewsArticle) => void;
  forYou?: NewsArticle[];
  latest?: NewsArticle[];
}

export const ForYouAndLatest: React.FC<ForYouAndLatestProps> = ({ onSelectArticle, forYou: forYouProp, latest: latestProp }) => {
  const [activeTab, setActiveTab] = useState<'latest' | 'popular'>('latest');
  const forYouStories = forYouProp ?? staticForYou;
  const latestBreakingList = latestProp ?? staticLatest;

  const popularList: NewsArticle[] = [
    {
      id: 'pop-1',
      title: "খাবারের বেলায় আমাদের 'মাছে ভাতে বাঙালি' কেন বলা হয়?",
      category: 'feature',
      categoryName: 'ফিচার',
      publishedAt: '৩ ঘণ্টা আগে'
    },
    {
      id: 'pop-2',
      title: "'নারী ক্রিকেট আর কোচিং করাব না' ক্ষোভ নিয়ে সরে দাঁড়াচ্ছেন ইমরান",
      category: 'sports',
      categoryName: 'খেলাধুলা',
      publishedAt: '১২ মিনিট আগে'
    },
    {
      id: 'pop-3',
      title: 'চ্যাটজিপিটিতে যে ৫ ধরনের সংবেদনশীল কাজ কখনোই করবেন না',
      category: 'tech',
      categoryName: 'তথ্যপ্রযুক্তি',
      publishedAt: '১ ঘণ্টা আগে'
    },
    {
      id: 'pop-4',
      title: 'আলু সেদ্ধর রান্নার পেছনে শত শত বছরের চমকপ্রদ ইতিহাস',
      category: 'feature',
      categoryName: 'ফিচার',
      publishedAt: '১৬ ঘণ্টা আগে'
    },
    {
      id: 'pop-5',
      title: '১০ বছরের কৌশলগত পার্টনারশিপ করলো গ্রামীণফোন ও বাংলাদেশ পুলিশ',
      category: 'economy',
      categoryName: 'অর্থনীতি',
      publishedAt: '১০ মিনিট আগে'
    }
  ];

  const currentList = activeTab === 'latest' ? latestBreakingList : popularList;

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-6 border-t border-neutral-200 dark:border-neutral-800">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        {/* ================= LEFT: আপনার জন্য (For You - 70% / 8 Cols) ================= */}
        <div className="lg:col-span-8">
          <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-red-600">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-red-600" />
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
                আপনার জন্য
              </h2>
              <ChevronRight className="w-5 h-5 text-neutral-400" />
            </div>
            <span className="text-xs text-neutral-500">নির্বাচিত বিশেষ সংবাদ</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {forYouStories.map((story, index) => (
              <article
                key={story.id}
                onClick={() => onSelectArticle(story)}
                className="group cursor-pointer bg-white dark:bg-neutral-850 rounded border border-neutral-200 dark:border-neutral-800 p-3 flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  {/* Thumbnail / Emblem representation */}
                  <div className="relative aspect-16/10 rounded overflow-hidden bg-neutral-100 dark:bg-neutral-800 mb-2.5">
                    {story.imageUrl ? (
                      <img
                        src={story.imageUrl}
                        alt={story.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : index === 0 ? (
                      /* Police Emblem style graphics for DMP */
                      <div className="w-full h-full bg-linear-to-br from-blue-900 via-indigo-900 to-slate-950 flex flex-col items-center justify-center p-3 text-center">
                        <Shield className="w-8 h-8 text-amber-400 mb-1" />
                        <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                          ঢাকা মেট্রোপলিটন পুলিশ
                        </span>
                        <span className="text-[9px] text-blue-200">শান্তি শৃঙ্খলা নিরাপত্তা</span>
                      </div>
                    ) : (
                      /* Kim Kardashian / Lifestyle placeholder */
                      <div className="w-full h-full bg-linear-to-br from-rose-950 via-purple-950 to-neutral-900 flex flex-col items-center justify-center p-3 text-center">
                        <span className="text-xs font-serif italic text-rose-300">
                          Entertainment Special
                        </span>
                        <span className="text-[10px] text-rose-100 font-semibold mt-1">
                          হলিউড গসিপ ও স্বাস্থ্য প্রতিবেদন
                        </span>
                      </div>
                    )}
                    <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                      {story.categoryName}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-neutral-900 dark:text-white leading-snug group-hover:text-red-600 dark:group-hover:text-red-400 mb-2">
                    {story.title}
                  </h3>

                  <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                    {story.excerpt}
                  </p>
                </div>

                <div className="text-[11px] text-neutral-400 flex items-center gap-1 mt-3 pt-2 border-t border-neutral-100 dark:border-neutral-800">
                  <Clock className="w-3 h-3" />
                  <span>{story.publishedAt}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* ================= RIGHT: সর্বশেষ / জনপ্রিয় (Latest / Popular - 30% / 4 Cols) ================= */}
        <div className="lg:col-span-4 bg-white dark:bg-neutral-850 rounded border border-neutral-200 dark:border-neutral-800 p-4 shadow-xs">
          {/* Header tabs with arrows */}
          <div className="flex items-center justify-between pb-2 mb-3 border-b-2 border-red-600">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setActiveTab('latest')}
                className={`text-base font-bold transition cursor-pointer ${activeTab === 'latest'
                  ? 'text-red-600 dark:text-red-500'
                  : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200'
                  }`}
              >
                সর্বশেষ
              </button>
              <button
                onClick={() => setActiveTab('popular')}
                className={`text-base font-bold transition cursor-pointer flex items-center gap-1 ${activeTab === 'popular'
                  ? 'text-red-600 dark:text-red-500'
                  : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200'
                  }`}
              >
                <TrendingUp className="w-4 h-4" />
                <span>জনপ্রিয়</span>
              </button>
            </div>

            <div className="flex items-center gap-1 text-neutral-400">
              <button
                onClick={() => setActiveTab(activeTab === 'latest' ? 'popular' : 'latest')}
                className="p-1 hover:text-red-600 transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveTab(activeTab === 'latest' ? 'popular' : 'latest')}
                className="p-1 hover:text-red-600 transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Numbered Story List */}
          <div className="flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800">
            {currentList.map((item) => (
              <article
                key={item.id}
                onClick={() => onSelectArticle(item)}
                className="group cursor-pointer py-2.5 flex items-start gap-3"
              >
                <div className="flex-1">
                  <h4 className="text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200 leading-snug group-hover:text-red-600 dark:group-hover:text-red-400">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-2 text-[10px] text-neutral-400 mt-1">
                    <span className="text-red-600 font-medium">{item.categoryName}</span>
                    <span>•</span>
                    <span>{item.publishedAt}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* All latest link */}
          <div className="pt-3 mt-2 border-t border-neutral-100 dark:border-neutral-800 text-center">
            <button
              onClick={() => alert('সর্বশেষ সকল সংবাদের পূর্ণাঙ্গ তালিকা লোড করা হচ্ছে')}
              className="text-xs font-bold text-red-600 hover:text-red-700 transition cursor-pointer"
            >
              সব খবর দেখুন &rarr;
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
