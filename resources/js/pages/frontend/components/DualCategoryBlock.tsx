import React from 'react';
import { ChevronRight, Clock, Briefcase, Building2 } from 'lucide-react';
import { NewsArticle, JobItem } from './../../../types/news';

interface DualCategoryBlockProps {
  leftTitle: string;
  leftCategory: string;
  leftLead?: NewsArticle;
  leftStories: NewsArticle[];
  rightTitle: string;
  rightCategory: string;
  rightLead?: NewsArticle;
  rightStories?: NewsArticle[];
  rightJobs?: JobItem[];
  onSelectArticle: (article: NewsArticle) => void;
  onSelectCategory?: (category: string) => void;
}

export const DualCategoryBlock: React.FC<DualCategoryBlockProps> = ({
  leftTitle,
  leftCategory,
  leftLead,
  leftStories,
  rightTitle,
  rightCategory,
  rightLead,
  rightStories,
  rightJobs,
  onSelectArticle,
  onSelectCategory
}) => {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-6 border-t border-neutral-200 dark:border-neutral-800">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

        {/* ================= LEFT COLUMN ================= */}
        <div className="flex flex-col">
          {/* Header */}
          <div
            onClick={() => onSelectCategory && onSelectCategory(leftCategory)}
            className="flex items-center justify-between pb-2 mb-4 border-b-2 border-red-600 cursor-pointer group"
          >
            <div className="flex items-center gap-1.5">
              <h2 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-red-600 transition">
                {leftTitle}
              </h2>
              <ChevronRight className="w-5 h-5 text-red-600" />
            </div>
            <span className="text-xs text-neutral-500 group-hover:text-red-600">
              আরও খবর &rarr;
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
            {/* Left Lead Story (with image) */}
            {leftLead && (
              <article
                onClick={() => onSelectArticle(leftLead)}
                className="sm:col-span-6 group cursor-pointer flex flex-col justify-between"
              >
                {leftLead.imageUrl && (
                  <div className="aspect-16/10 rounded overflow-hidden bg-neutral-100 dark:bg-neutral-800 mb-2.5">
                    <img
                      src={leftLead.imageUrl}
                      alt={leftLead.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                )}
                {leftLead.kicker && (
                  <span className="text-xs font-bold text-red-600 mb-1">
                    {leftLead.kicker}
                  </span>
                )}
                <h3 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white leading-snug group-hover:text-red-600 dark:group-hover:text-red-400 mb-2">
                  {leftLead.title}
                </h3>
                {leftLead.excerpt && (
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-3 leading-relaxed mb-2">
                    {leftLead.excerpt}
                  </p>
                )}
                <span className="text-[11px] text-neutral-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {leftLead.publishedAt}
                </span>
              </article>
            )}

            {/* Left Sub-stories List */}
            <div className={`${leftLead ? 'sm:col-span-6' : 'sm:col-span-12'} flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800`}>
              {leftStories.map((story) => (
                <article
                  key={story.id}
                  onClick={() => onSelectArticle(story)}
                  className="group cursor-pointer py-2 first:pt-0"
                >
                  {story.kicker && (
                    <span className="text-[11px] font-bold text-red-600 block mb-0.5">
                      {story.kicker}
                    </span>
                  )}
                  <h4 className="text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200 leading-snug group-hover:text-red-600 dark:group-hover:text-red-400">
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

        {/* ================= RIGHT COLUMN ================= */}
        <div className="flex flex-col">
          {/* Header */}
          <div
            onClick={() => onSelectCategory && onSelectCategory(rightCategory)}
            className="flex items-center justify-between pb-2 mb-4 border-b-2 border-red-600 cursor-pointer group"
          >
            <div className="flex items-center gap-1.5">
              <h2 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-red-600 transition">
                {rightTitle}
              </h2>
              <ChevronRight className="w-5 h-5 text-red-600" />
            </div>
            <span className="text-xs text-neutral-500 group-hover:text-red-600">
              আরও খবর &rarr;
            </span>
          </div>

          {/* If Job items */}
          {rightJobs && rightJobs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {rightJobs.map((job) => (
                <div
                  key={job.id}
                  onClick={() => alert(`চাকরির বিজ্ঞপ্তি: ${job.company}\nপদ: ${job.title}\nবেতন: ${job.salary}\nআবেদনের শেষ তারিখ: ${job.deadline}`)}
                  className="p-3 rounded border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-850 hover:border-red-500 hover:shadow-xs transition cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-7 h-7 rounded bg-red-100 dark:bg-red-950/60 text-red-600 flex items-center justify-center shrink-0">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-neutral-900 dark:text-white line-clamp-1">
                        {job.company}
                      </span>
                    </div>
                    <h4 className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 line-clamp-2">
                      {job.title}
                    </h4>
                  </div>
                  <div className="mt-2 pt-2 border-t border-neutral-100 dark:border-neutral-800 text-[10px] text-neutral-500 flex justify-between">
                    <span className="text-emerald-600 font-semibold">{job.salary}</span>
                    <span>শেষ সময়: {job.deadline}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
              {/* Right Lead Story (if present) */}
              {rightLead && (
                <article
                  onClick={() => onSelectArticle(rightLead)}
                  className="sm:col-span-6 group cursor-pointer flex flex-col justify-between"
                >
                  {rightLead.imageUrl && (
                    <div className="aspect-16/10 rounded overflow-hidden bg-neutral-100 dark:bg-neutral-800 mb-2.5">
                      <img
                        src={rightLead.imageUrl}
                        alt={rightLead.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>
                  )}
                  {rightLead.kicker && (
                    <span className="text-xs font-bold text-red-600 mb-1">
                      {rightLead.kicker}
                    </span>
                  )}
                  <h3 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white leading-snug group-hover:text-red-600 dark:group-hover:text-red-400 mb-2">
                    {rightLead.title}
                  </h3>
                  {rightLead.excerpt && (
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-3 leading-relaxed mb-2">
                      {rightLead.excerpt}
                    </p>
                  )}
                  <span className="text-[11px] text-neutral-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {rightLead.publishedAt}
                  </span>
                </article>
              )}

              {/* Right Sub-stories List */}
              <div className={`${rightLead ? 'sm:col-span-6' : 'sm:col-span-12'} flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800`}>
                {rightStories && rightStories.map((story) => (
                  <article
                    key={story.id}
                    onClick={() => onSelectArticle(story)}
                    className="group cursor-pointer py-2 first:pt-0"
                  >
                    {story.kicker && (
                      <span className="text-[11px] font-bold text-red-600 block mb-0.5">
                        {story.kicker}
                      </span>
                    )}
                    <h4 className="text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200 leading-snug group-hover:text-red-600 dark:group-hover:text-red-400">
                      {story.title}
                    </h4>
                    <span className="text-[10px] text-neutral-400 mt-1 block">
                      {story.publishedAt}
                    </span>
                  </article>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
