import React, { useEffect } from 'react';
import { X, ChevronUp, ChevronDown } from 'lucide-react';
import { YoutubeVideo } from './../../../types/news';

interface ShortsModalProps {
  short: YoutubeVideo | null;
  shorts: YoutubeVideo[];
  onClose: () => void;
  onSelectShort: (short: YoutubeVideo) => void;
}

export const ShortsModal: React.FC<ShortsModalProps> = ({ short, shorts, onClose, onSelectShort }) => {
  const currentIndex = short ? shorts.findIndex((s) => s.id === short.id) : -1;

  const step = (delta: number) => {
    if (shorts.length < 2 || currentIndex < 0) return;
    onSelectShort(shorts[(currentIndex + delta + shorts.length) % shorts.length]);
  };

  useEffect(() => {
    if (!short) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown') step(1);
      if (e.key === 'ArrowUp') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [short, currentIndex]);

  if (!short) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4" onClick={onClose}>
      <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white p-2 rounded-full bg-neutral-800/80 cursor-pointer z-50" aria-label="Close">
        <X className="w-6 h-6" />
      </button>

      <div className="relative flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
        {shorts.length > 1 && (
          <div className="hidden sm:flex flex-col gap-3 text-white">
            <button onClick={() => step(-1)} className="p-3 bg-neutral-800/80 hover:bg-neutral-700 rounded-full cursor-pointer transition" title="পূর্ববর্তী শর্ট">
              <ChevronUp className="w-6 h-6" />
            </button>
            <button onClick={() => step(1)} className="p-3 bg-neutral-800/80 hover:bg-neutral-700 rounded-full cursor-pointer transition" title="পরবর্তী শর্ট">
              <ChevronDown className="w-6 h-6" />
            </button>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <div className="w-[min(340px,86vw)] sm:w-[360px] aspect-9/16 max-h-[82vh] rounded-2xl overflow-hidden shadow-2xl border border-neutral-800 bg-black">
            <iframe
              key={short.youtubeId}
              className="w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${short.youtubeId}?autoplay=1&rel=0&playsinline=1&loop=1&playlist=${short.youtubeId}`}
              title={short.title}
              allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
          <h3 className="text-sm font-semibold text-white leading-snug max-w-[360px] line-clamp-2">{short.title}</h3>
          {shorts.length > 1 && (
            <div className="flex sm:hidden items-center justify-center gap-4 text-white">
              <button onClick={() => step(-1)} className="p-2 bg-neutral-800/80 rounded-full cursor-pointer"><ChevronUp className="w-5 h-5" /></button>
              <button onClick={() => step(1)} className="p-2 bg-neutral-800/80 rounded-full cursor-pointer"><ChevronDown className="w-5 h-5" /></button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
