import React, { useRef } from 'react';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { YoutubeVideo } from './../../../types/news';

interface ShortsSectionProps {
  shorts: YoutubeVideo[];
  onSelectShort: (short: YoutubeVideo) => void;
}

export const ShortsSection: React.FC<ShortsSectionProps> = ({ shorts, onSelectShort }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  if (shorts.length === 0) return null;

  const scroll = (direction: 'left' | 'right') => {
    scrollContainerRef.current?.scrollBy({ left: direction === 'left' ? -280 : 280, behavior: 'smooth' });
  };

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-6 border-t border-neutral-200 dark:border-neutral-800">
      <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-red-600">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-600 animate-pulse" />
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">শর্টস</h2>
          <span className="text-xs text-neutral-400">| ছোট ভিডিওতে দ্রুত সংবাদ</span>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => scroll('left')}
            className="p-1.5 rounded-full border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition cursor-pointer"
            title="পূর্ববর্তী শর্টস"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-1.5 rounded-full border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition cursor-pointer"
            title="পরবর্তী শর্টস"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div ref={scrollContainerRef} className="flex gap-4 overflow-x-auto no-scrollbar pb-2 scroll-smooth">
        {shorts.map((short) => (
          <div
            key={short.id}
            onClick={() => onSelectShort(short)}
            className="shrink-0 w-44 sm:w-48 aspect-9/16 rounded-xl overflow-hidden relative cursor-pointer group shadow-sm hover:shadow-lg transition-all transform hover:-translate-y-1 bg-neutral-900"
          >
            <img
              src={short.thumbnailUrl}
              alt={short.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-between p-3 z-10">
              <div className="flex items-center justify-between text-[11px] text-white/90">
                {short.category ? (
                  <span className="bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded font-medium">{short.category}</span>
                ) : (
                  <span />
                )}
                {short.duration && <span className="bg-red-600/80 px-1.5 py-0.5 rounded text-[10px] font-bold">{short.duration}</span>}
              </div>

              <div className="self-center w-11 h-11 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-115 transition-transform">
                <Play className="w-5 h-5 fill-white ml-0.5" />
              </div>

              <div>
                <h4 className="text-xs font-bold text-white leading-snug line-clamp-3 group-hover:text-red-300 transition">{short.title}</h4>
                {short.publishedAt && <span className="text-[10px] text-neutral-300 mt-1 block">{short.publishedAt}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
