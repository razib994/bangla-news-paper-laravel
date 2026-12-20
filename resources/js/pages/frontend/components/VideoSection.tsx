import React from 'react';
import { Play, Clock, Video } from 'lucide-react';
import { YoutubeVideo } from './../../../types/news';

interface VideoSectionProps {
  videos: YoutubeVideo[];
  onSelectVideo: (video: YoutubeVideo) => void;
}

export const VideoSection: React.FC<VideoSectionProps> = ({ videos, onSelectVideo }) => {
  if (videos.length === 0) return null;

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-6 border-t border-neutral-200 dark:border-neutral-800">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 mb-4 border-b-2 border-red-600">
        <div className="flex items-center gap-2">
          <Video className="w-5 h-5 text-red-600" />
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
            ভিডিও গ্যালারি
          </h2>
        </div>
        <span className="text-xs text-neutral-500">বিশেষ প্রতিবেদন ও টকশো</span>
      </div>

      {/* 4 Video Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {videos.map((vid) => (
          <div
            key={vid.id}
            onClick={() => onSelectVideo(vid)}
            className="group cursor-pointer bg-white dark:bg-neutral-850 rounded overflow-hidden border border-neutral-200 dark:border-neutral-800 flex flex-col justify-between hover:shadow-md transition"
          >
            <div>
              {/* Thumbnail with overlay play button */}
              <div className="relative aspect-16/10 overflow-hidden bg-neutral-900">
                <img
                  src={vid.thumbnailUrl}
                  alt={vid.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300 opacity-90"
                />

                {/* Red Circular Play Button in Center */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-115 transition-transform">
                    <Play className="w-4 h-4 fill-white ml-0.5" />
                  </div>
                </div>

                {/* Duration Badge bottom-right */}
                {vid.duration && (
                  <span className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-xs text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                    {vid.duration}
                  </span>
                )}

                {/* Category tag bottom-left */}
                {vid.category && (
                  <span className="absolute bottom-2 left-2 bg-red-600 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded">
                    {vid.category}
                  </span>
                )}
              </div>

              {/* Title */}
              <div className="p-3">
                <h3 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white leading-snug group-hover:text-red-600 dark:group-hover:text-red-400 line-clamp-2">
                  {vid.title}
                </h3>
              </div>
            </div>

            {/* Meta */}
            <div className="px-3 pb-3 flex items-center justify-between text-[11px] text-neutral-400">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {vid.publishedAt}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
