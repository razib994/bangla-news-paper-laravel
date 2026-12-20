import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { YoutubeVideo } from './../../../types/news';

interface YouTubeModalProps {
  video: Pick<YoutubeVideo, 'youtubeId' | 'title'> | null;
  onClose: () => void;
}

export const YouTubeModal: React.FC<YouTubeModalProps> = ({ video, onClose }) => {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={onClose}>
      <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between text-white mb-2 gap-3">
          <h3 className="font-bold text-sm sm:text-base line-clamp-1">{video.title}</h3>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded cursor-pointer" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="aspect-video bg-black rounded overflow-hidden">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
};

export const YouTubeEmbed: React.FC<{ youtubeId: string; title: string }> = ({ youtubeId, title }) => (
  <div className="aspect-video bg-black rounded-lg overflow-hidden">
    <iframe
      className="w-full h-full"
      src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
      title={title}
      loading="lazy"
      allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
    />
  </div>
);
