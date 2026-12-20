import { router } from '@inertiajs/react';
import React, { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { toBengaliNumber } from './../../../utils/bengaliNumbers';

export interface DivisionStat {
  key: string;
  name: string;
  en: string;
  count: number;
  latest: { id: string; title: string; publishedAt?: string | null }[];
}

/** Schematic Bangladesh map: one polygon per division (viewBox 650×590), label at its centre. */
const SHAPES: Record<string, { points: string; label: [number, number]; fill: string }> = {
  rangpur: { points: '243,72 306,88 298,150 236,145', label: [270, 112], fill: '#34a06c' },
  rajshahi: { points: '180,152 250,152 266,238 188,230', label: [218, 192], fill: '#2d7a5a' },
  mymensingh: { points: '300,145 368,160 361,213 300,208', label: [334, 182], fill: '#2a7a70' },
  sylhet: { points: '380,160 474,168 467,244 380,215', label: [419, 202], fill: '#1f5c45' },
  dhaka: { points: '267,216 378,224 370,325 261,311', label: [316, 268], fill: '#b5173b' },
  khulna: { points: '188,320 266,320 260,438 188,422', label: [226, 372], fill: '#2d6a35' },
  barishal: { points: '268,328 338,336 322,438 268,430', label: [301, 382], fill: '#256058' },
  chittagong: { points: '372,295 466,280 498,469 396,422', label: [436, 355], fill: '#213585' },
};

/** Compact hover map for the দেশজুড়ে sidebar: hover shows count + latest headlines, click selects the division. */
export const DivisionMapCompact: React.FC<{
  stats: DivisionStat[];
  selected: string;
  onSelect: (key: string) => void;
}> = ({ stats, selected, onSelect }) => {
  const [hover, setHover] = useState<string | null>(null);
  const active = hover ?? (selected !== 'all' ? selected : null);
  const current = active ? stats.find((s) => s.key === active) : null;

  return (
    <div>
      <div className="bg-neutral-50 dark:bg-neutral-900 rounded border border-neutral-200 dark:border-neutral-800 p-2 mb-3">
        <svg viewBox="130 40 420 460" className="w-full h-auto max-h-[340px]" role="group" aria-label="বাংলাদেশের বিভাগীয় মানচিত্র">
          <defs>
            <filter id="div-shadow-c" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#000" floodOpacity="0.35" />
            </filter>
          </defs>
          {stats.map((s) => {
            const shape = SHAPES[s.key];
            if (!shape) return null;
            const isActive = active === s.key;
            const dimmed = active !== null && !isActive;
            const isSelected = selected === s.key;
            return (
              <g
                key={s.key}
                tabIndex={0}
                role="button"
                aria-label={`${s.name} বিভাগ`}
                onMouseEnter={() => setHover(s.key)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(s.key)}
                onBlur={() => setHover(null)}
                onClick={() => onSelect(isSelected ? 'all' : s.key)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onSelect(isSelected ? 'all' : s.key))}
                style={{
                  cursor: 'pointer',
                  outline: 'none',
                  transformBox: 'fill-box',
                  transformOrigin: 'center',
                  transform: isActive ? 'translateY(-5px) scale(1.06)' : 'none',
                  transition: 'transform .25s ease, opacity .25s ease',
                  opacity: dimmed ? 0.5 : 1,
                  filter: isActive ? 'url(#div-shadow-c)' : undefined,
                }}
              >
                <polygon
                  points={shape.points}
                  fill={isSelected ? '#dc2626' : shape.fill}
                  stroke="#fff"
                  strokeWidth={isActive ? 3 : 2}
                  strokeLinejoin="round"
                  style={{ filter: isActive ? 'brightness(1.18)' : undefined, transition: 'filter .25s ease, fill .25s ease' }}
                />
                <text x={shape.label[0]} y={shape.label[1]} textAnchor="middle" fill="#fff" fontSize={s.key === 'dhaka' ? 17 : 15} fontWeight={700} pointerEvents="none">
                  {s.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="min-h-[96px] rounded border border-neutral-200 dark:border-neutral-800 p-3 mb-3 text-xs">
        {current ? (
          <>
            <div className="flex items-baseline justify-between mb-2">
              <span className="font-black text-sm text-neutral-900 dark:text-white">{current.name} বিভাগ</span>
              <span className="font-semibold text-red-600">{toBengaliNumber(current.count)} টি সংবাদ</span>
            </div>
            {current.latest.length === 0 ? (
              <p className="text-neutral-500">এখনো কোনো সংবাদ প্রকাশিত হয়নি।</p>
            ) : (
              <ul className="space-y-1.5">
                {current.latest.slice(0, 2).map((a) => (
                  <li key={a.id}>
                    <a href={`/article/${a.id}`} className="text-neutral-700 dark:text-neutral-300 hover:text-red-600 line-clamp-2 font-medium">
                      {a.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <button onClick={() => router.visit(`/archive?division=${current.key}`)} className="mt-2 inline-flex items-center gap-1 font-bold text-red-600 hover:text-red-700 cursor-pointer">
              সব খবর <ArrowRight className="w-3 h-3" />
            </button>
          </>
        ) : (
          <p className="text-neutral-500 text-center py-4">মানচিত্রের কোনো বিভাগের ওপর মাউস নিন</p>
        )}
      </div>
    </div>
  );
};
