import React from 'react';
import { ChevronRight, BookOpen, GraduationCap, Laptop } from 'lucide-react';
import { NewsArticle } from './../../../types/news';
import {
  literatureStories as staticLiterature,
  educationStories as staticEducation,
  techStories as staticTech
} from './../../../newsData';

interface TriCategorySectionProps {
  onSelectArticle: (article: NewsArticle) => void;
  onSelectCategory: (category: string) => void;
  literature?: NewsArticle[];
  education?: NewsArticle[];
  tech?: NewsArticle[];
}

export const TriCategorySection: React.FC<TriCategorySectionProps> = ({
  onSelectArticle,
  onSelectCategory,
  literature: literatureProp,
  education: educationProp,
  tech: techProp
}) => {
  const literatureStories = literatureProp ?? staticLiterature;
  const educationStories = educationProp ?? staticEducation;
  const techStories = techProp ?? staticTech;
  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-6 border-t border-neutral-200 dark:border-neutral-800">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Column 1: সাহিত্য (Literature) */}
        <div className="bg-white dark:bg-neutral-850 p-4 rounded border border-neutral-200 dark:border-neutral-800">
          <div
            onClick={() => onSelectCategory('literature')}
            className="flex items-center justify-between pb-2 mb-3 border-b-2 border-red-600 cursor-pointer group"
          >
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-red-600" />
              <h3 className="font-bold text-base text-neutral-900 dark:text-white group-hover:text-red-600">
                সাহিত্য
              </h3>
            </div>
            <ChevronRight className="w-4 h-4 text-red-600" />
          </div>

          <div className="flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800">
            {literatureStories.map((story) => (
              <article
                key={story.id}
                onClick={() => onSelectArticle(story)}
                className="py-2.5 first:pt-0 group cursor-pointer"
              >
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

        {/* Column 2: শিক্ষা (Education) */}
        <div className="bg-white dark:bg-neutral-850 p-4 rounded border border-neutral-200 dark:border-neutral-800">
          <div
            onClick={() => onSelectCategory('education')}
            className="flex items-center justify-between pb-2 mb-3 border-b-2 border-red-600 cursor-pointer group"
          >
            <div className="flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-red-600" />
              <h3 className="font-bold text-base text-neutral-900 dark:text-white group-hover:text-red-600">
                শিক্ষা
              </h3>
            </div>
            <ChevronRight className="w-4 h-4 text-red-600" />
          </div>

          <div className="flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800">
            {educationStories.map((story) => (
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

        {/* Column 3: তথ্যপ্রযুক্তি (Technology) */}
        <div className="bg-white dark:bg-neutral-850 p-4 rounded border border-neutral-200 dark:border-neutral-800">
          <div
            onClick={() => onSelectCategory('tech')}
            className="flex items-center justify-between pb-2 mb-3 border-b-2 border-red-600 cursor-pointer group"
          >
            <div className="flex items-center gap-1.5">
              <Laptop className="w-4 h-4 text-red-600" />
              <h3 className="font-bold text-base text-neutral-900 dark:text-white group-hover:text-red-600">
                তথ্যপ্রযুক্তি
              </h3>
            </div>
            <ChevronRight className="w-4 h-4 text-red-600" />
          </div>

          <div className="flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800">
            {techStories.map((story) => (
              <article
                key={story.id}
                onClick={() => onSelectArticle(story)}
                className="py-2.5 first:pt-0 group cursor-pointer"
              >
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
    </section>
  );
};
