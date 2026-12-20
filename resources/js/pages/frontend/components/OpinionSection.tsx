import React from 'react';
import { Quote, ChevronRight, Clock } from 'lucide-react';
import { OpinionColumn } from './../../../types/news';
import { opinionColumns } from './../../../newsData';

interface OpinionSectionProps {
  onSelectOpinion: (opinion: OpinionColumn) => void;
}

export const OpinionSection: React.FC<OpinionSectionProps> = ({ onSelectOpinion }) => {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-6 border-t border-neutral-200 dark:border-neutral-800">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-2 mb-4 border-b-2 border-red-600">
        <div className="flex items-center gap-2">
          <Quote className="w-5 h-5 text-red-600 fill-red-100 dark:fill-red-950" />
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
            মতামত ও বিশ্লেষণ
          </h2>
        </div>
        <span className="text-xs text-neutral-500">সম্পাদকীয় ও মুক্তমত</span>
      </div>

      {/* Opinion Quote Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {opinionColumns.map((op) => (
          <div
            key={op.id}
            onClick={() => onSelectOpinion(op)}
            className="group cursor-pointer rounded-lg bg-neutral-50 dark:bg-neutral-850 p-5 border border-neutral-200 dark:border-neutral-800 hover:border-red-400 hover:shadow-md transition relative flex flex-col justify-between"
          >
            <div className="absolute top-3 right-4 text-red-600/20 group-hover:text-red-600/30 transition">
              <Quote className="w-12 h-12" />
            </div>

            <div>
              <span className="text-xs font-semibold text-red-600">সম্পাদকীয় কলাম</span>
              <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white leading-snug group-hover:text-red-600 dark:group-hover:text-red-400 mt-1 mb-3">
                {op.title}
              </h3>

              <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 italic leading-relaxed mb-4 relative z-10">
                "{op.quote}"
              </p>
            </div>

            {/* Author Profile */}
            <div className="flex items-center gap-3 pt-3 border-t border-neutral-200 dark:border-neutral-800">
              <img
                src={op.authorAvatar}
                alt={op.author}
                className="w-10 h-10 rounded-full object-cover border-2 border-red-500/30"
              />
              <div className="flex-1">
                <h4 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white">
                  {op.author}
                </h4>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                  {op.designation}
                </p>
              </div>
              <span className="text-[10px] text-neutral-400 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {op.publishedAt}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
