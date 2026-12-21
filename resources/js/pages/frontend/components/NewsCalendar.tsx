import { router } from '@inertiajs/react';
import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getHijriDate, toBengaliNumber } from './../../../utils/bengaliNumbers';

const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
const WEEKDAYS = ['র', 'সো', 'ম', 'বু', 'বৃ', 'শু', 'শ'];

const pad = (n: number) => String(n).padStart(2, '0');
const ymd = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;

interface NewsCalendarProps {
  /** Currently selected date (YYYY-MM-DD) */
  selected?: string | null;
  /** Called after a day is chosen (e.g. to close a popover). Navigation happens automatically. */
  onPick?: (date: string) => void;
  extraParams?: Record<string, string>;
}

/** Month calendar; days that have published news get a dot. Picking a day opens /archive?date=… */
export const NewsCalendar: React.FC<NewsCalendarProps> = ({ selected, onPick, extraParams }) => {
  const initial = selected ? new Date(selected + 'T00:00:00') : new Date();
  const [year, setYear] = useState(initial.getFullYear());
  const [month, setMonth] = useState(initial.getMonth());
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/archive/dates?month=${year}-${pad(month + 1)}`, { signal: controller.signal, headers: { Accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : { counts: {} }))
      .then((d) => setCounts(d.counts ?? {}))
      .catch(() => undefined);
    return () => controller.abort();
  }, [year, month]);

  const shift = (delta: number) => {
    const d = new Date(year, month + delta, 1);
    setYear(d.getFullYear());
    setMonth(d.getMonth());
  };

  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(firstWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const hijriStart = getHijriDate(new Date(year, month, 1));
  const hijriEnd = getHijriDate(new Date(year, month, daysInMonth));
  const hijriRange =
    hijriStart.month === hijriEnd.month
      ? `${hijriEnd.month} ${hijriEnd.year}`
      : `${hijriStart.month}${hijriStart.year === hijriEnd.year ? '' : ` ${hijriStart.year}`} – ${hijriEnd.month} ${hijriEnd.year}`;
  const today = new Date();
  const todayStr = ymd(today.getFullYear(), today.getMonth(), today.getDate());

  const pick = (day: number) => {
    const date = ymd(year, month, day);
    onPick?.(date);
    router.get('/archive', { ...extraParams, date }, { preserveScroll: false });
  };

  return (
    <div className="w-full select-none text-neutral-800 dark:text-neutral-200">
      <div className="flex items-center justify-between mb-2">
        <button onClick={() => shift(-1)} className="p-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-700 cursor-pointer" aria-label="আগের মাস">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="text-center text-sm font-bold">
          {MONTHS[month]} {toBengaliNumber(year)}
          <span className="block text-[11px] font-normal text-neutral-500 dark:text-neutral-400">{hijriRange} হিজরি</span>
        </span>
        <button onClick={() => shift(1)} className="p-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-700 cursor-pointer" aria-label="পরের মাস">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <div className="grid grid-cols-7 text-center text-[11px] text-neutral-400 mb-1">
        {WEEKDAYS.map((w) => (
          <div key={w}>{w}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center">
        {cells.map((day, i) => {
          if (day === null) return <div key={`e${i}`} />;
          const date = ymd(year, month, day);
          const n = counts[date] ?? 0;
          const isSelected = selected === date;
          return (
            <button
              key={date}
              onClick={() => pick(day)}
              title={n ? `${toBengaliNumber(n)} টি সংবাদ` : 'কোনো সংবাদ নেই'}
              className={`relative h-10 rounded text-xs leading-tight cursor-pointer transition ${
                isSelected
                  ? 'bg-red-600 text-white font-bold'
                  : date === todayStr
                    ? 'ring-1 ring-red-500 font-bold hover:bg-red-50 dark:hover:bg-neutral-700'
                    : n
                      ? 'font-semibold hover:bg-red-50 dark:hover:bg-neutral-700'
                      : 'text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'
              }`}
            >
              {toBengaliNumber(day)}
              <span className="block text-[9px] font-normal opacity-70">{getHijriDate(new Date(year, month, day)).day}</span>
              {n > 0 && !isSelected && <span className="absolute top-1 right-1 w-1 h-1 rounded-full bg-red-500" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};
