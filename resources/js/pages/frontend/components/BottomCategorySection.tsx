import React from 'react';
import { ChevronRight, HeartHandshake, BookOpenCheck, Clock, MapPin } from 'lucide-react';
import { NewsArticle } from './../../../types/news';
import {
  religionStories as staticReligion,
  humanityStories as staticHumanity,
  chittagongStories as staticChittagong
} from './../../../newsData';

interface BottomCategorySectionProps {
  onSelectArticle: (article: NewsArticle) => void;
  onSelectCategory: (category: string) => void;
  religion?: NewsArticle[];
  humanity?: NewsArticle[];
  chittagong?: NewsArticle[];
}

export const BottomCategorySection: React.FC<BottomCategorySectionProps> = ({
  onSelectArticle,
  onSelectCategory,
  religion: religionProp,
  humanity: humanityProp,
  chittagong: chittagongProp
}) => {
  const religionStories = religionProp ?? staticReligion;
  const humanityStories = humanityProp ?? staticHumanity;
  const chittagongStories = chittagongProp ?? staticChittagong;
  const relLead = religionStories[0];
  const relSub = religionStories.slice(1);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6 border-t border-neutral-200 dark:border-neutral-800 space-y-8">

      {/* ================= 2-Column: ধর্ম (Religion) & জাগো মানবতা (Humanity) ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* ধর্ম (Religion) */}
        <div>
          <div
            onClick={() => onSelectCategory('religion')}
            className="flex items-center justify-between pb-2 mb-4 border-b-2 border-emerald-600 cursor-pointer group"
          >
            <div className="flex items-center gap-1.5">
              <BookOpenCheck className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-emerald-600 transition">
                ইসলাম ও জীবন
              </h2>
              <ChevronRight className="w-5 h-5 text-emerald-600" />
            </div>
            <span className="text-xs text-neutral-500 group-hover:text-emerald-600">
              ধর্মীয় বার্তা &rarr;
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Religion Lead */}
            <article
              onClick={() => onSelectArticle(relLead)}
              className="group cursor-pointer flex flex-col justify-between"
            >
              <div className="aspect-16/10 rounded overflow-hidden bg-neutral-900 mb-2">
                <img
                  src={relLead.imageUrl}
                  alt={relLead.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-white group-hover:text-emerald-600 leading-snug mb-1">
                {relLead.title}
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed mb-2">
                {relLead.excerpt}
              </p>
              <span className="text-[10px] text-neutral-400">
                {relLead.publishedAt}
              </span>
            </article>

            {/* Sub stories */}
            <div className="flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800">
              {relSub.map((story) => (
                <article
                  key={story.id}
                  onClick={() => onSelectArticle(story)}
                  className="py-2 first:pt-0 group cursor-pointer"
                >
                  {story.kicker && (
                    <span className="text-[10px] font-bold text-emerald-600 block mb-0.5">
                      {story.kicker}
                    </span>
                  )}
                  <h4 className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 group-hover:text-emerald-600 leading-snug">
                    {story.title}
                  </h4>
                  <span className="text-[10px] text-neutral-400 mt-1 block">
                    {story.publishedAt}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* জাগো মানবতা (Humanity) */}
        <div>
          <div
            onClick={() => onSelectCategory('humanity')}
            className="flex items-center justify-between pb-2 mb-4 border-b-2 border-red-600 cursor-pointer group"
          >
            <div className="flex items-center gap-1.5">
              <HeartHandshake className="w-5 h-5 text-red-600" />
              <h2 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-red-600 transition">
                জাগো মানবতা
              </h2>
              <ChevronRight className="w-5 h-5 text-red-600" />
            </div>
            <span className="text-xs text-neutral-500 group-hover:text-red-600">
              সহায়তার আবেদন &rarr;
            </span>
          </div>

          <div className="flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800 bg-white dark:bg-neutral-850 p-3 rounded border border-neutral-200 dark:border-neutral-800">
            {humanityStories.map((story) => (
              <article
                key={story.id}
                onClick={() => onSelectArticle(story)}
                className="py-2.5 first:pt-0 group cursor-pointer"
              >
                {story.kicker && (
                  <span className="text-[10px] font-bold text-red-600 block mb-0.5">
                    {story.kicker}
                  </span>
                )}
                <h4 className="text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200 group-hover:text-red-600 leading-snug">
                  {story.title}
                </h4>
                <span className="text-[10px] text-neutral-400 mt-1 block">
                  {story.publishedAt}
                </span>
              </article>
            ))}
          </div>
        </div>

      </div>

      {/* ================= চট্টগ্রাম (Chittagong Regional Desk) ================= */}
      <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
        <div
          onClick={() => onSelectCategory('chittagong')}
          className="flex items-center justify-between pb-2 mb-4 border-b-2 border-blue-600 cursor-pointer group"
        >
          <div className="flex items-center gap-1.5">
            <MapPin className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-blue-600 transition">
              চট্টগ্রাম আঞ্চলিক বার্তা
            </h2>
            <ChevronRight className="w-5 h-5 text-blue-600" />
          </div>
          <span className="text-xs text-neutral-500 group-hover:text-blue-600">
            বন্দর নগরীর খবর &rarr;
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {chittagongStories.map((story) => (
            <div
              key={story.id}
              onClick={() => onSelectArticle(story)}
              className="p-3 bg-white dark:bg-neutral-850 rounded border border-neutral-200 dark:border-neutral-800 hover:border-blue-500 transition cursor-pointer group flex flex-col justify-between"
            >
              <h4 className="text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200 group-hover:text-blue-600 leading-snug">
                {story.title}
              </h4>
              <span className="text-[10px] text-neutral-400 mt-2 block">
                {story.publishedAt}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
