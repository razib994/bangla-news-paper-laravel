import React from 'react';
import { Play, Clock, Share2, Bookmark } from 'lucide-react';
import { NewsArticle } from './../../../types/news';
import {
  leadArticles as staticLeadArticles,
  heroBottomStrip as staticBottomStrip,
  rightSidebarTopStories as staticSidebarStories
} from './../../../newsData';
import { AdSlot } from './AdSlot';
import { Link } from '@inertiajs/react';

interface HeroSectionProps {
  onSelectArticle: (article: NewsArticle) => void;
  onBookmarkArticle?: (article: NewsArticle) => void;
  bookmarkedIds?: string[];
  onOpenLiveTv: () => void;
  leadArticles?: NewsArticle[];
  bottomStrip?: NewsArticle[];
  sidebarStories?: NewsArticle[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectArticle,
  onBookmarkArticle,
  bookmarkedIds = [],
  onOpenLiveTv,
  leadArticles: leadProp,
  bottomStrip: bottomStripProp,
  sidebarStories: sidebarProp
}) => {
  const leads = leadProp ?? staticLeadArticles;
  const bottomStrip = bottomStripProp ?? staticBottomStrip;
  const sidebarStories = sidebarProp ?? staticSidebarStories;
  const mainLead = leads[0];
  const airportCard = leads[1];
  const carGangCard = leads[2];
  const middleGridStories = leads.slice(3, 9);

  return (
    <section className="w-full max-w-6xl mx-auto px-4 pt-4 pb-6">
      {/* 3-Column Asymmetric Grid matching Jago News 24 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        {/* ================= COLUMN 1: LEFT LEAD (approx 4 of 12 cols = 33%) ================= */}
        <div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-neutral-200 dark:border-neutral-800 pb-6 lg:pb-0 lg:pr-5">
          <Link
            href={`/article/${mainLead.id}`}
            className="group cursor-pointer flex flex-col"
          >
            {/* Red Kicker */}
            <div className="flex items-center gap-1.5 mb-1.5">
              <span className="text-red-600 dark:text-red-500 font-bold text-sm tracking-wide">
                {mainLead.kicker}
              </span>
              <span className="text-neutral-400 text-xs">•</span>
              <span className="text-neutral-500 dark:text-neutral-400 text-xs flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {mainLead.publishedAt}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white leading-[1.25] tracking-tight group-hover:text-red-600 dark:group-hover:text-red-400 transition mb-3">
              {mainLead.title}
            </h1>

            {/* Lead Story Image */}
            <div className="relative w-full aspect-16/10 overflow-hidden rounded bg-neutral-100 dark:bg-neutral-800 mb-3 shadow-xs">
              <img
                src={mainLead.imageUrl}
                alt={mainLead.title}
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                loading="eager"
              />
              {(mainLead.district || mainLead.categoryName) && (
                <span className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-xs text-white text-[11px] px-2 py-0.5 rounded font-medium">
                  {mainLead.district || mainLead.categoryName}
                </span>
              )}
            </div>

            {/* Excerpt */}
            <p className="text-neutral-700 dark:text-neutral-300 text-sm leading-relaxed mb-4">
              {mainLead.excerpt}
            </p>

            {/* Footer row */}
            <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 pt-2 border-t border-neutral-100 dark:border-neutral-800">
              <span>প্রতিবেদক: {mainLead.author}</span>
              <span className="text-red-600 font-semibold group-hover:underline">
                সম্পূর্ণ খবর পড়তে ক্লিক করুন &rarr;
              </span>
            </div>
          </Link>
        </div>

        {/* ================= COLUMN 2: CENTER GRID (approx 5 of 12 cols = 42%) ================= */}
        <div className="lg:col-span-5 flex flex-col gap-4 lg:border-r border-neutral-200 dark:border-neutral-800 lg:pr-5">

          {/* Top 2 Side-by-side featured cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
            {/* Card 1: Airport Terminal visual with text overlay */}
            <Link
              href={`/article/${airportCard.id}`}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-16/10 rounded overflow-hidden bg-neutral-100 dark:bg-neutral-800 mb-2">
                <img
                  src={airportCard.imageUrl}
                  alt={airportCard.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-2.5">
                  {(airportCard.kicker || airportCard.district || airportCard.categoryName) && (
                    <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wide">
                      {airportCard.kicker || airportCard.district || airportCard.categoryName}
                    </span>
                  )}
                  {airportCard.excerpt && (
                    <p className="text-xs font-bold text-white line-clamp-2">
                      {airportCard.excerpt}
                    </p>
                  )}
                </div>
              </div>
              <div className="text-[11px] text-neutral-500 dark:text-neutral-400 flex items-center gap-1 mb-1">
                <Clock className="w-3 h-3" />
                <span>{airportCard.publishedAt}</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-white leading-snug group-hover:text-red-600 dark:group-hover:text-red-400">
                {airportCard.title}
              </h3>
            </Link>

            {/* Card 2: Car gang arrest */}
            <Link
              href={`/article/${carGangCard.id}`}
              className="group cursor-pointer flex flex-col"
            >
              <div className="flex items-center gap-1 text-red-600 font-bold text-xs mb-1">
                <span>{carGangCard.kicker}</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-white leading-snug group-hover:text-red-600 dark:group-hover:text-red-400 mb-1.5">
                {carGangCard.title}
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-3 leading-relaxed">
                {carGangCard.excerpt}
              </p>
              <div className="text-[11px] text-neutral-500 dark:text-neutral-400 flex items-center gap-1 mt-auto pt-2">
                <Clock className="w-3 h-3" />
                <span>{carGangCard.publishedAt}</span>
              </div>
            </Link>
          </div>

          {/* Sub-grid of 6 stories (including Jago Live card) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 pb-4 border-b border-neutral-200 dark:border-neutral-800">
            {middleGridStories.map((story) => {
              if (story.isLive) {
                return (
                  <div
                    key={story.id}
                    onClick={onOpenLiveTv}
                    className="p-3 bg-red-600 text-white rounded cursor-pointer hover:bg-red-700 transition flex flex-col justify-between shadow-xs"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="flex items-center gap-1.5 text-xs font-bold bg-white text-red-600 px-2 py-0.5 rounded">
                        <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                        লাইভ টিভি
                      </span>
                      <Play className="w-4 h-4 fill-white" />
                    </div>
                    <h4 className="text-xs font-bold leading-tight">
                      {story.title}
                    </h4>
                    <span className="text-[10px] text-red-100 mt-2">
                      এখনই সরাসরি দেখুন &rarr;
                    </span>
                  </div>
                );
              }

              return (
                <Link
                  key={story.id}
                  href={`/article/${story.id}`}
                  className="group cursor-pointer py-1 flex flex-col justify-between border-b border-neutral-100 dark:border-neutral-800/80 pb-2 sm:border-b-0 sm:pb-0"
                >
                  <div>
                    {story.kicker && (
                      <span className="text-[11px] font-bold text-red-600 dark:text-red-400 block mb-0.5">
                        {story.kicker}
                      </span>
                    )}
                    <h4 className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-neutral-100 leading-snug group-hover:text-red-600 dark:group-hover:text-red-400">
                      {story.title}
                    </h4>
                  </div>
                  <div className="text-[11px] text-neutral-400 dark:text-neutral-500 mt-1">
                    {story.publishedAt}
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Bottom row of 4 horizontal thumbnail stories */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {bottomStrip.map((item) => (
              <Link
                key={item.id}
                href={`/article/${item.id}`}
                className="group cursor-pointer p-2 rounded bg-neutral-50 dark:bg-neutral-800/50 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition flex flex-col justify-between"
              >
                <h5 className="text-[11px] font-semibold text-neutral-800 dark:text-neutral-200 line-clamp-3 group-hover:text-red-600 leading-snug">
                  {item.title}
                </h5>
                <span className="text-[10px] text-neutral-400 mt-1">
                  {item.publishedAt}
                </span>
              </Link>
            ))}
          </div>

        </div>

        {/* ================= COLUMN 3: RIGHT SIDEBAR (approx 3 of 12 cols = 25%) ================= */}
        <div className="lg:col-span-3 flex flex-col gap-4">

          {/* Ad 1: Bactrol */}
          <AdSlot placement="sidebar_top" />

          {/* 4 Stacked Breaking Cards */}
          <div className="flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800 bg-white dark:bg-neutral-850 p-2 rounded border border-neutral-200 dark:border-neutral-800 shadow-xs">
            <div className="text-xs font-bold text-neutral-800 dark:text-neutral-200 uppercase tracking-wide pb-2 flex items-center gap-1.5 border-b border-red-600">
              <span className="w-1.5 h-3 bg-red-600 rounded-xs" />
              <span>গুরুত্বপূর্ণ আপডেট</span>
            </div>

            {sidebarStories.map((item, idx) => (
              <Link
                key={item.id}
                href={`/article/${item.id}`}
                className="group cursor-pointer py-3 first:pt-2.5 last:pb-1"
              >
                <div className="flex items-start gap-2.5">

                  <div className="flex-1">
                    <h4 className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-neutral-100 leading-snug group-hover:text-red-600 dark:group-hover:text-red-400">
                      {item.title}
                    </h4>
                    <span className="text-[11px] text-neutral-400 mt-1 block">
                      {item.publishedAt}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Ad 2: Pran Milk */}
          <AdSlot placement="sidebar_bottom" />

        </div>

      </div>
    </section>
  );
};
