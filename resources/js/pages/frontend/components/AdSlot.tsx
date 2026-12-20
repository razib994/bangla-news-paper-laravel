import { usePage } from '@inertiajs/react';
import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AdItem } from './../../../types/news';

interface AdSlotProps {
  placement: string;
  className?: string;
}

function trackView(id: number) {
  const url = `/ads/${id}/view`;
  if (navigator.sendBeacon) {
    navigator.sendBeacon(url);
  } else {
    fetch(url, { method: 'POST', keepalive: true }).catch(() => undefined);
  }
}

const AdBox: React.FC<{ ad: AdItem; compact: boolean }> = ({ ad, compact }) => {
  useEffect(() => {
    trackView(ad.id);
  }, [ad.id]);

  const body =
    ad.type === 'image' && ad.imageUrl ? (
      <img src={ad.imageUrl} alt={ad.headline} loading="lazy" className="w-full h-auto rounded object-cover" />
    ) : (
      <div
        className={`rounded text-white ${compact ? 'p-3 text-center' : 'p-4 flex items-center justify-between gap-4'}`}
        style={{ backgroundColor: ad.bgColor || '#1e3a8a' }}
      >
        <div>
          <div className="font-bold text-sm sm:text-lg">{ad.headline}</div>
          {ad.description && <p className="text-xs sm:text-sm opacity-90 mt-1">{ad.description}</p>}
        </div>
        {ad.ctaLabel && (
          <span className={`inline-block bg-white/90 text-neutral-900 text-xs font-bold px-4 py-2 rounded whitespace-nowrap ${compact ? 'mt-2' : ''}`}>
            {ad.ctaLabel}
          </span>
        )}
      </div>
    );

  return (
    <div className="relative">
      <span className="absolute top-1 right-2 z-10 text-[10px] text-white bg-black/50 px-1 rounded">বিজ্ঞাপন</span>
      {ad.hasLink && ad.clickUrl ? (
        <a href={ad.clickUrl} target="_blank" rel="sponsored noopener noreferrer" className="block">
          {body}
        </a>
      ) : (
        body
      )}
    </div>
  );
};

/** Renders every live ad the admin assigned to `placement`. Renders nothing when there are none. */
export const AdSlot: React.FC<AdSlotProps> = ({ placement, className = '' }) => {
  const { ads } = usePage<{ ads?: Record<string, AdItem[]> }>().props;
  const [dismissed, setDismissed] = useState(false);
  const items = ads?.[placement] ?? [];

  if (items.length === 0 || dismissed) return null;

  const compact = placement.startsWith('sidebar');

  if (placement === 'sticky_bottom') {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-neutral-900 border-t-2 border-yellow-400 shadow-2xl p-2">
        <div className="max-w-4xl mx-auto relative">
          <AdBox ad={items[0]} compact={false} />
          <button
            onClick={() => setDismissed(true)}
            className="absolute -top-1 left-0 p-1 bg-black/60 text-white rounded-full cursor-pointer"
            title="বিজ্ঞাপন বন্ধ করুন"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${compact ? 'my-2' : 'w-full max-w-6xl mx-auto my-4 px-2 sm:px-0'} space-y-3 ${className}`}
    >
      {items.map((ad) => (
        <AdBox key={ad.id} ad={ad} compact={compact} />
      ))}
    </div>
  );
};
