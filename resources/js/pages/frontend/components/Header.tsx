import { getPrayerTimes } from '@/utils/prayerTimes';
import { useDhakaWeather } from '@/utils/weather';
import React, { useState } from 'react';
import { router, usePage } from '@inertiajs/react';
import {
  Search,
  Moon,
  Sun,
  Bookmark,
  CloudSun,
  Clock,
  Menu,
  X,
  Radio,
  CalendarDays,
  Home,
  ChevronDown
} from 'lucide-react';
import { getFormattedBengaliDate } from './../../../utils/bengaliNumbers';
import { AdSlot } from './AdSlot';
import { NewsCalendar } from './NewsCalendar';
import { breakingHeadlines } from './../../../newsData';
import { BreakingTicker } from './../components/BreakingTicker';

interface HeaderProps {
  onSelectCategory: (catId: string) => void;
  activeCategory: string;
  onOpenSearch: () => void;
  onOpenBookmarks: () => void;
  bookmarksCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  language: 'bn' | 'en';
  onToggleLanguage: () => void;
  onOpenLiveTv: () => void;
}

type Popover = null | 'weather' | 'prayer' | 'calendar' | 'more';

const iconBtn =
  'relative flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:border-red-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 dark:hover:text-red-400 transition cursor-pointer';

export const Header: React.FC<HeaderProps> = ({
  onSelectCategory,
  activeCategory,
  onOpenSearch,
  onOpenBookmarks,
  bookmarksCount,
  darkMode,
  onToggleDarkMode,
  language,
  onToggleLanguage,
  onOpenLiveTv
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [popover, setPopover] = useState<Popover>(null);

  const bengaliDate = getFormattedBengaliDate();
  const weather = useDhakaWeather();

  const { categories = [], site, breaking = [] } = usePage().props as {
    breaking?: { id: string; title: string }[];
    categories?: { id: string; name: string; en: string }[];
    site?: { site_name: string; logo: string };
  };

  const mainCategories = categories.slice(0, 9);
  const subCategories = categories.slice(9);
  const label = (c: { name: string; en: string }) => (language === 'bn' ? c.name : c.en);
  const toggle = (p: Exclude<Popover, null>) => setPopover(popover === p ? null : p);
  const close = () => setPopover(null);

  const activeInMore = subCategories.some((c) => c.id === activeCategory);

  return (
    <>
      <AdSlot placement="header" />

      {/* ───────── Utility bar ───────── */}
      <div className="relative z-50 bg-neutral-900 text-neutral-300 text-[11px] sm:text-xs">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0 truncate">
            <CalendarDays className="w-3.5 h-3.5 text-red-500 shrink-0" />
            <span className="font-semibold text-white truncate">{bengaliDate.gregorian}</span>
            <span className="hidden md:inline text-neutral-600">|</span>
            <span className="hidden md:inline">{bengaliDate.bangla}</span>
            <span className="hidden lg:inline text-neutral-600">|</span>
            <span className="hidden lg:inline">{bengaliDate.hijri}</span>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Weather */}
            <div className="relative">
              <button onClick={() => toggle('weather')} className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-white/10 transition cursor-pointer" title="আবহাওয়া পূর্বাভাস">
                <CloudSun className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">ঢাকা{weather ? ` ${weather.temp}°` : ''}</span>
              </button>
              {popover === 'weather' && (
                <>
                  <div className="fixed inset-0 z-40" onClick={close} />
                  <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-neutral-800 rounded-xl shadow-2xl border border-neutral-200 dark:border-neutral-700 p-4 z-50 text-neutral-800 dark:text-neutral-200">
                    <div className="flex justify-between items-center pb-3 border-b border-neutral-100 dark:border-neutral-700">
                      <span className="font-bold text-sm">আজকের আবহাওয়া (ঢাকা)</span>
                      <button onClick={close} className="p-1 rounded text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700 cursor-pointer"><X className="w-4 h-4" /></button>
                    </div>
                    {weather ? (
                      <>
                        <div className="py-3 text-center">
                          <div className="text-4xl font-bold text-amber-500">{weather.temp}° সে.</div>
                          <div className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{weather.description}</div>
                        </div>
                        <div className="text-xs grid grid-cols-2 gap-2 pt-3 border-t border-neutral-100 dark:border-neutral-700">
                          {[['আর্দ্রতা', weather.humidity], ['বাতাস', weather.wind], ['বৃষ্টিপাত', weather.rain], ['সূর্যাস্ত', weather.sunset]].map(([k, v]) => (
                            <div key={k}><span className="text-neutral-400">{k}: </span><span className="font-semibold">{v}</span></div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <div className="py-6 text-center text-sm text-neutral-500 dark:text-neutral-400">আবহাওয়ার তথ্য লোড হচ্ছে…</div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Prayer */}
            <div className="relative">
              <button onClick={() => toggle('prayer')} className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-white/10 transition cursor-pointer" title="নামাজের সময়সূচি">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span className="hidden sm:inline">নামাজ</span>
              </button>
              {popover === 'prayer' && (
                <>
                  <div className="fixed inset-0 z-40" onClick={close} />
                  <div className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-neutral-800 rounded-xl shadow-2xl border border-neutral-200 dark:border-neutral-700 p-4 z-50 text-neutral-800 dark:text-neutral-200">
                    <div className="flex justify-between items-center pb-3 border-b border-neutral-100 dark:border-neutral-700">
                      <span className="font-bold text-sm">
                        নামাজের সময়সূচি (ঢাকা)
                        <span className="block text-[11px] font-normal text-neutral-500 dark:text-neutral-400">{bengaliDate.gregorian} · {bengaliDate.hijri}</span>
                      </span>
                      <button onClick={close} className="p-1 rounded text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700 cursor-pointer"><X className="w-4 h-4" /></button>
                    </div>
                    <div className="py-3 space-y-1.5 text-sm">
                      {getPrayerTimes().map(([n, t]) => (
                        <div key={n} className="flex justify-between px-2 py-1.5 rounded-lg odd:bg-neutral-50 dark:odd:bg-neutral-700/50">
                          <span className="text-neutral-500 dark:text-neutral-400">{n}</span>
                          <span className="font-semibold">{t}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            <span className="hidden sm:block w-px h-4 bg-neutral-700 mx-1" />

            <button onClick={onToggleDarkMode} className="p-1.5 rounded hover:bg-white/10 transition cursor-pointer" title={darkMode ? 'লাইট মোড' : 'ডার্ক মোড'}>
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            <button onClick={onToggleLanguage} className="px-2.5 py-1 rounded border border-neutral-600 hover:border-red-500 hover:text-white text-[11px] font-bold transition cursor-pointer">
              {language === 'bn' ? 'EN' : 'বাং'}
            </button>
          </div>
        </div>
      </div>

      {/* ───────── Brand row ───────── */}
      <div className="bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex items-center justify-between gap-4">
          <button onClick={() => onSelectCategory('all')} className="shrink-0 cursor-pointer group" aria-label={site?.site_name ?? 'Home'}>
            <img
              src={site?.logo ?? '/assets/images/logo/logo.png'}
              alt={site?.site_name ?? 'Logo'}
              className="h-11 sm:h-16 w-auto max-w-[58vw] object-contain group-hover:opacity-90 transition"
            />
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search pill (desktop) */}
            <button
              onClick={onOpenSearch}
              className="hidden md:flex items-center gap-2 w-64 lg:w-80 h-10 px-4 rounded-full border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-sm text-neutral-500 hover:border-red-400 transition cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>খবর খুঁজুন…</span>
            </button>
            <button onClick={onOpenSearch} className={`md:hidden ${iconBtn}`} title="খবর অনুসন্ধান" aria-label="অনুসন্ধান">
              <Search className="w-4 h-4" />
            </button>

            {/* Archive calendar (phones use the menu's আর্কাইভ link) */}
            <div className="relative hidden sm:block">
              <button onClick={() => toggle('calendar')} className={iconBtn} title="তারিখ অনুযায়ী সংবাদ" aria-label="ক্যালেন্ডার">
                <CalendarDays className="w-[18px] h-[18px]" />
              </button>
              {popover === 'calendar' && (
                <>
                  <div className="fixed inset-0 z-40" onClick={close} />
                  <div className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-neutral-800 rounded-xl shadow-2xl border border-neutral-200 dark:border-neutral-700 p-4 z-50">
                    <div className="text-xs font-bold mb-2 text-neutral-600 dark:text-neutral-300">তারিখ অনুযায়ী সংবাদ আর্কাইভ</div>
                    <NewsCalendar onPick={close} />
                  </div>
                </>
              )}
            </div>

            {/* Bookmarks */}
            <button onClick={onOpenBookmarks} className={iconBtn} title="সংরক্ষিত সংবাদ" aria-label="সংরক্ষিত সংবাদ">
              <Bookmark className="w-[18px] h-[18px]" />
              {bookmarksCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {bookmarksCount}
                </span>
              )}
            </button>

            {/* Live TV */}
            {/* <button
              onClick={onOpenLiveTv}
              className="flex items-center gap-1.5 h-10 px-3 sm:px-4 rounded-full bg-gradient-to-r from-red-600 to-red-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-red-600/30 hover:from-red-700 hover:to-red-800 transition cursor-pointer"
            >
              <Radio className="w-4 h-4 animate-pulse" />
              <span>লাইভ</span>
            </button> */}
          </div>
        </div>
      </div>

      {/* ───────── Sticky navigation ───────── */}
      <nav className="sticky top-0 z-40 bg-white/95 dark:bg-neutral-900/95 backdrop-blur border-b-2 border-red-600 shadow-sm">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 flex items-center">
          <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2.5 mr-1 text-neutral-700 dark:text-neutral-200 hover:text-red-600 rounded-lg cursor-pointer" aria-label="মেনু">
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center overflow-x-auto no-scrollbar text-sm font-semibold whitespace-nowrap">
            <button
              onClick={() => onSelectCategory('all')}
              className={`flex items-center gap-1.5 px-3.5 py-3 relative transition cursor-pointer ${activeCategory === 'all' ? 'text-red-600' : 'text-neutral-700 dark:text-neutral-300 hover:text-red-600'}`}
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">{language === 'bn' ? 'হোম' : 'Home'}</span>
              {activeCategory === 'all' && <span className="absolute left-3 right-3 -bottom-[2px] h-[3px] bg-red-600 rounded-t" />}
            </button>

            {mainCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-3.5 py-3 relative transition cursor-pointer ${isActive ? 'text-red-600 font-bold' : 'text-neutral-700 dark:text-neutral-300 hover:text-red-600 dark:hover:text-red-400'}`}
                >
                  {label(cat)}
                  {isActive && <span className="absolute left-3 right-3 -bottom-[2px] h-[3px] bg-red-600 rounded-t" />}
                </button>
              );
            })}
          </div>

          {subCategories.length > 0 && (
            <div className="relative hidden lg:block ml-auto pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <button
                onClick={() => toggle('more')}
                className={`flex items-center gap-1 px-3.5 py-3 text-sm font-semibold transition cursor-pointer ${activeInMore || popover === 'more' ? 'text-red-600' : 'text-neutral-700 dark:text-neutral-300 hover:text-red-600'}`}
              >
                {language === 'bn' ? 'আরও' : 'More'}
                <ChevronDown className={`w-4 h-4 transition-transform ${popover === 'more' ? 'rotate-180' : ''}`} />
              </button>
              {popover === 'more' && (
                <>
                  <div className="fixed inset-0 z-40" onClick={close} />
                  <div className="absolute right-0 top-full mt-1 w-[min(560px,90vw)] bg-white dark:bg-neutral-800 rounded-xl shadow-2xl border border-neutral-200 dark:border-neutral-700 p-3 z-50 grid grid-cols-3 gap-1">
                    {subCategories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          close();
                          onSelectCategory(cat.id);
                        }}
                        className={`text-left px-3 py-2 rounded-lg text-sm transition cursor-pointer hover:bg-red-50 dark:hover:bg-neutral-700 hover:text-red-600 ${activeCategory === cat.id ? 'text-red-600 font-bold bg-red-50 dark:bg-red-950/30' : 'text-neutral-700 dark:text-neutral-200'}`}
                      >
                        {label(cat)}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* ───────── Breaking ticker ───────── */}
      <BreakingTicker
        headlines={breaking.length ? breaking.map((b) => b.title) : breakingHeadlines}
        onHeadlineClick={(_, i) => breaking[i] && router.visit(`/article/${breaking[i].id}`)}
        label="ব্রেকিং"
        speed={70}
      />

      {/* ───────── Mobile menu ───────── */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-[86%] max-w-sm h-full bg-white dark:bg-neutral-900 shadow-2xl overflow-y-auto animate-in slide-in-from-left duration-200">
            <div className="flex items-center justify-between p-4 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-900">
              <img src={site?.logo ?? '/assets/images/logo/logo.png'} alt={site?.site_name ?? 'Logo'} className="h-9 w-auto max-w-[70%] object-contain bg-white rounded p-1" />
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-white/80 hover:text-white rounded-lg cursor-pointer" aria-label="বন্ধ করুন">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenSearch(); }}
                className="w-full flex items-center gap-2 h-11 px-4 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-sm text-neutral-500 mb-3 cursor-pointer"
              >
                <Search className="w-4 h-4" /> খবর খুঁজুন…
              </button>

              <div className="grid grid-cols-2 gap-1 text-sm font-medium">
                <button
                  onClick={() => { onSelectCategory('all'); setMobileMenuOpen(false); }}
                  className="col-span-2 flex items-center gap-2 text-left px-3 py-2.5 rounded-lg bg-red-50 dark:bg-red-950/30 text-red-600 font-bold cursor-pointer"
                >
                  <Home className="w-4 h-4" /> {language === 'bn' ? 'হোম' : 'Home'}
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => { onSelectCategory(cat.id); setMobileMenuOpen(false); }}
                    className={`text-left px-3 py-2.5 rounded-lg transition cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800 ${activeCategory === cat.id ? 'text-red-600 font-bold' : 'text-neutral-800 dark:text-neutral-200'}`}
                  >
                    {label(cat)}
                  </button>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap gap-2">
                <a href="/archive" className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-neutral-700 dark:text-neutral-200">
                  <CalendarDays className="w-4 h-4 text-red-600" /> আর্কাইভ
                </a>
                <button
                  onClick={() => { setMobileMenuOpen(false); onOpenBookmarks(); }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-neutral-700 dark:text-neutral-200 cursor-pointer"
                >
                  <Bookmark className="w-4 h-4 text-red-600" /> সংরক্ষিত ({bookmarksCount})
                </button>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}
    </>
  );
};
