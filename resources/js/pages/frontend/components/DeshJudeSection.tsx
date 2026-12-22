import React, { useState } from 'react';
import { ChevronRight, MapPin } from 'lucide-react';
import { NewsArticle } from './../../../types/news';
import { DivisionMapCompact, DivisionStat } from './DivisionMap';
import { deshJudeStories as staticDeshJudeStories } from './../../../newsData';
import geo from '@/data/bd-geo.json';

interface DeshJudeSectionProps {
  onSelectArticle: (article: NewsArticle) => void;
  stories?: NewsArticle[];
  divisionStats?: DivisionStat[];
}

export const DeshJudeSection: React.FC<DeshJudeSectionProps> = ({ onSelectArticle, stories: storiesProp, divisionStats = [] }) => {
  const deshJudeStories = storiesProp ?? staticDeshJudeStories;
  const [selectedDivision, setSelectedDivision] = useState<string>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('all');
  const [selectedUpazila, setSelectedUpazila] = useState<string>('all');

  const staticDivisions = [
    { id: 'all', name: 'সকল বিভাগ', count: 48 },
    { id: 'dhaka', name: 'ঢাকা', count: 18 },
    { id: 'chittagong', name: 'চট্টগ্রাম', count: 12 },
    { id: 'rajshahi', name: 'রাজশাহী', count: 6 },
    { id: 'khulna', name: 'খুলনা', count: 4 },
    { id: 'barishal', name: 'বরিশাল', count: 3 },
    { id: 'sylhet', name: 'সিলেট', count: 5 },
    { id: 'rangpur', name: 'রংপুর', count: 4 },
    { id: 'mymensingh', name: 'ময়মনসিংহ', count: 3 }
  ];

  const divisions = divisionStats.length > 0
    ? [
        { id: 'all', name: 'সকল বিভাগ', count: divisionStats.reduce((n, d) => n + d.count, 0) },
        ...divisionStats.map((d) => ({ id: d.key, name: d.name, count: d.count })),
      ]
    : staticDivisions;

  // Dependent filters: every Bangladesh district / upazila, narrowed by the division and district picked.
  const districtList = (selectedDivision === 'all' ? geo : geo.filter((g) => g.key === selectedDivision)).flatMap((g) => g.districts);
  const upazilaList = districtList.find((d) => d.name === selectedDistrict)?.upazilas ?? [];

  const filteredStories = deshJudeStories.filter(
    (s) =>
      (selectedDivision === 'all' || s.division === selectedDivision) &&
      (selectedDistrict === 'all' || s.district?.normalize('NFC') === selectedDistrict) &&
      (selectedUpazila === 'all' || s.upazila?.normalize('NFC') === selectedUpazila)
  );

  const featuredStory = filteredStories.find((s) => s.isLead) || filteredStories[0];
  const listStories = filteredStories.filter((s) => s.id !== featuredStory?.id);

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-6 border-t border-neutral-200 dark:border-neutral-800">
      {/* Header with Title and Filter Dropdowns */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-3 mb-4 border-b-2 border-red-600 gap-3">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-red-600" />
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
            দেশজুড়ে
          </h2>
          <ChevronRight className="w-5 h-5 text-neutral-400" />
        </div>

        {/* Division/District/Upazila Filter Form */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <select
            value={selectedDivision}
            onChange={(e) => {
              setSelectedDivision(e.target.value);
              setSelectedDistrict('all');
              setSelectedUpazila('all');
            }}
            className="bg-neutral-100 dark:bg-neutral-850 border border-neutral-300 dark:border-neutral-700 rounded px-3 py-1.5 text-neutral-800 dark:text-neutral-200 focus:outline-hidden focus:border-red-600 cursor-pointer"
          >
            {divisions.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>

          <select
            value={selectedDistrict}
            onChange={(e) => {
              setSelectedDistrict(e.target.value);
              setSelectedUpazila('all');
            }}
            className="bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded px-3 py-1.5 text-neutral-800 dark:text-neutral-200 focus:outline-hidden focus:border-red-600 cursor-pointer"
          >
            <option value="all">জেলা নির্বাচন করুন</option>
            {districtList.map((d) => (
              <option key={d.name} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>

          <select
            value={selectedUpazila}
            onChange={(e) => setSelectedUpazila(e.target.value)}
            disabled={selectedDistrict === 'all'}
            className="bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded px-3 py-1.5 text-neutral-800 dark:text-neutral-200 focus:outline-hidden focus:border-red-600 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="all">উপজেলা</option>
            {upazilaList.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>

        </div>
      </div>

      {/* Main Grid: Left News & Right Division Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        {/* Left 8 Columns: Regional Stories */}
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

            {/* Featured Story with Image */}
            {featuredStory && (
              <div
                onClick={() => onSelectArticle(featuredStory)}
                className="md:col-span-6 bg-white dark:bg-neutral-850 rounded border border-neutral-200 dark:border-neutral-800 p-3 group cursor-pointer hover:shadow-md transition"
              >
                <div className="relative aspect-16/10 rounded overflow-hidden bg-neutral-900 mb-3">
                  <img
                    src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&auto=format&fit=crop&q=80"
                    alt={featuredStory.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2.5">
                    <span className="text-white text-xs font-semibold">
                      {featuredStory.district} • {featuredStory.upazila}
                    </span>
                  </div>
                </div>
                <h3 className="text-base font-bold text-neutral-900 dark:text-white leading-snug group-hover:text-red-600 dark:group-hover:text-red-400 mb-2">
                  {featuredStory.title}
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-3 leading-relaxed">
                  {featuredStory.excerpt}
                </p>
                <div className="text-[11px] text-neutral-400 mt-2">
                  {featuredStory.publishedAt}
                </div>
              </div>
            )}

            {/* List of other stories */}
            <div className="md:col-span-6 flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800 bg-white dark:bg-neutral-850 rounded border border-neutral-200 dark:border-neutral-800 p-3">
              {listStories.map((story) => (
                <article
                  key={story.id}
                  onClick={() => onSelectArticle(story)}
                  className="group cursor-pointer py-2.5 first:pt-0 last:pb-0"
                >
                  <div className="flex items-center gap-1.5 text-[11px] text-red-600 font-bold mb-1">
                    <span>{story.district || 'জেলা'}</span>
                    <span>•</span>
                    <span className="text-neutral-400 font-normal">{story.publishedAt}</span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200 leading-snug group-hover:text-red-600 dark:group-hover:text-red-400">
                    {story.title}
                  </h4>
                </article>
              ))}
            </div>

          </div>
        </div>

        {/* Right 4 Columns: "এক ক্লিকে বিভাগের খবর" Interactive Map */}
        <div className="lg:col-span-4 bg-white dark:bg-neutral-850 rounded border border-neutral-200 dark:border-neutral-800 p-4 shadow-xs">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-neutral-200 dark:border-neutral-700">
            <span className="font-bold text-sm text-neutral-900 dark:text-white">
              এক ক্লিকে বিভাগের খবর
            </span>
            <span className="text-[11px] text-red-600 font-semibold">
              ৮টি প্রশাসনিক বিভাগ
            </span>
          </div>

          <DivisionMapCompact
            stats={divisionStats}
            selected={selectedDivision}
            onSelect={setSelectedDivision}
          />

          {/* Quick Division Badges Grid */}
          <div className="grid grid-cols-2 gap-1.5 text-xs">
            {divisions.filter(d => d.id !== 'all').map((d) => (
              <button
                key={d.id}
                onClick={() => setSelectedDivision(d.id)}
                className={`p-1.5 rounded text-left flex justify-between items-center transition cursor-pointer ${selectedDivision === d.id
                  ? 'bg-red-600 text-white font-bold'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                  }`}
              >
                <span>{d.name}</span>
                <span className="text-[10px] opacity-75">{d.count}</span>
              </button>
            ))}
          </div>

          {selectedDivision !== 'all' && (
            <button
              onClick={() => setSelectedDivision('all')}
              className="w-full mt-2 py-1 text-center text-xs text-red-600 hover:underline cursor-pointer"
            >
              সকল বিভাগের খবর দেখুন
            </button>
          )}
        </div>

      </div>
    </section>
  );
};
