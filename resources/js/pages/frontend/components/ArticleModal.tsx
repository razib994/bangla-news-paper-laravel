import React, { useState, useEffect } from 'react';
import {
  X,
  Clock,
  Volume2,
  VolumeX,
  Bookmark,
  Facebook,
  Twitter,
  Copy,
  Check,
  ThumbsUp
} from 'lucide-react';
import { NewsArticle } from './../../../types/news';

interface ArticleModalProps {
  article: NewsArticle | null;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (article: NewsArticle) => void;
  onSelectRelated: (article: NewsArticle) => void;
  allArticles: NewsArticle[];
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  onClose,
  isBookmarked,
  onToggleBookmark,
  onSelectRelated,
  allArticles
}) => {
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(148);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlayingAudio) {
      interval = setInterval(() => {
        setAudioProgress((prev) => {
          if (prev >= 100) {
            setIsPlayingAudio(false);
            return 0;
          }
          return prev + 2;
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isPlayingAudio]);

  if (!article) return null;

  const related = allArticles
    .filter((a) => a.id !== article.id && (a.category === article.category || a.categoryName === article.categoryName))
    .slice(0, 3);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'large':
        return 'text-lg sm:text-xl leading-relaxed';
      case 'xlarge':
        return 'text-xl sm:text-2xl leading-loose';
      default:
        return 'text-base sm:text-lg leading-relaxed';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 rounded-xl max-w-3xl w-full overflow-hidden shadow-2xl border border-neutral-200 dark:border-neutral-800 my-6 relative max-h-[92vh] flex flex-col">

        {/* Sticky Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950">
          <div className="flex items-center gap-2">
            <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded">
              {article.categoryName}
            </span>
            <span className="text-xs text-neutral-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.publishedAt}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Font Size Selector */}
            <div className="flex items-center gap-1 bg-neutral-200 dark:bg-neutral-800 rounded p-0.5 text-xs">
              <button
                onClick={() => setFontSize('normal')}
                className={`px-1.5 py-0.5 rounded font-bold ${fontSize === 'normal' ? 'bg-white dark:bg-neutral-700 shadow-xs' : ''}`}
                title="সাধারণ ফন্ট সাইজ"
              >
                A
              </button>
              <button
                onClick={() => setFontSize('large')}
                className={`px-1.5 py-0.5 rounded font-bold ${fontSize === 'large' ? 'bg-white dark:bg-neutral-700 shadow-xs' : ''}`}
                title="বড় ফন্ট সাইজ"
              >
                A+
              </button>
              <button
                onClick={() => setFontSize('xlarge')}
                className={`px-1.5 py-0.5 rounded font-bold ${fontSize === 'xlarge' ? 'bg-white dark:bg-neutral-700 shadow-xs' : ''}`}
                title="সর্বোচ্চ ফন্ট সাইজ"
              >
                A++
              </button>
            </div>

            {/* Bookmark */}
            <button
              onClick={() => onToggleBookmark(article)}
              className={`p-1.5 rounded hover:bg-neutral-200 dark:hover:bg-neutral-800 cursor-pointer ${isBookmarked ? 'text-red-600' : 'text-neutral-500'
                }`}
              title={isBookmarked ? 'সংরক্ষণ মুছে ফেলুন' : 'সংবাদটি সংরক্ষণ করুন'}
            >
              <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-red-600' : ''}`} />
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-500 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-4 sm:px-8 py-6 space-y-5">

          {/* Headline & Kicker */}
          <div>
            {article.kicker && (
              <span className="text-sm sm:text-base font-bold text-red-600 block mb-1">
                {article.kicker}
              </span>
            )}
            <h1 className="text-xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white leading-tight">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 mt-3 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <span>প্রতিবেদক: <strong className="text-neutral-800 dark:text-neutral-200">{article.author || 'জাগো নিউজ ডেস্ক'}</strong></span>
              <span>পাঠের আনুমানিক সময়: {article.readTime || '২ মিনিট'}</span>
            </div>
          </div>

          {/* Audio News Reader Widget */}
          <div className="bg-neutral-100 dark:bg-neutral-850 p-3 rounded-lg flex items-center justify-between gap-4 border border-neutral-200 dark:border-neutral-800">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                className="w-10 h-10 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow cursor-pointer transition shrink-0"
              >
                {isPlayingAudio ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <div>
                <div className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                  {isPlayingAudio ? 'সংবাদটি অডিওতে পড়া হচ্ছে...' : 'সংবাদটি অডিওতে শুনুন (ভার্চুয়াল ভয়েস)'}
                </div>
                <div className="text-[10px] text-neutral-500">
                  জাগো অডিও বুলেটিন সার্ভিস
                </div>
              </div>
            </div>

            {isPlayingAudio && (
              <div className="w-32 bg-neutral-300 dark:bg-neutral-700 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-red-600 h-full transition-all duration-300"
                  style={{ width: `${audioProgress}%` }}
                />
              </div>
            )}
          </div>

          {/* Featured Image */}
          {article.imageUrl && (
            <div className="rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-800">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full max-h-[420px] object-cover"
              />
              <div className="p-2 text-center text-xs text-neutral-500 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-950">
                ছবি: জাগো নিউজ ২৪ আর্কাইভ
              </div>
            </div>
          )}

          {/* Article Body Prose */}
          <div className={`space-y-4 font-normal text-neutral-800 dark:text-neutral-200 ${getFontSizeClass()}`}>
            {article.content ? (
              article.content.map((p, i) => (
                <p key={i} className="leading-relaxed">
                  {p}
                </p>
              ))
            ) : (
              <>
                <p className="leading-relaxed">
                  {article.excerpt || 'এই বিষয়ে প্রাপ্ত তথ্যানুযায়ী সংশ্লিষ্ট কর্তৃপক্ষ জরুরি পদক্ষেপ গ্রহণ করেছে এবং প্রয়োজনীয় তদন্ত প্রক্রিয়া শুরু করেছে।'}
                </p>
                <p className="leading-relaxed">
                  সংশ্লিষ্ট কর্মকর্তারা সাংবাদিকদের জানিয়েছেন, জনস্বার্থ ও সামগ্রিক পরিস্থিতি বিবেচনায় রেখেই এই সিদ্ধান্ত নেওয়া হয়েছে। ঘটনার সত্যতা যাচাইয়ের জন্য ইতিমধ্যে ঊর্ধ্বতন পর্যায়ের একটি তদন্ত কমিটি গঠন করা হয়েছে।
                </p>
                <blockquote className="border-l-4 border-red-600 pl-4 py-2 my-4 italic text-neutral-700 dark:text-neutral-300 bg-red-50/50 dark:bg-red-950/20 rounded-r">
                  "জনগণের নিরাপত্তা ও সঠিক তথ্যের অবাধ প্রবাহ নিশ্চিত করতে কোনো ধরনের অপপ্রচার বা অনিয়ম সহ্য করা হবে না।"
                </blockquote>
                <p className="leading-relaxed">
                  এদিকে সাধারণ নাগরিক ও ভুক্তভোগীরা আশা করছেন, দ্রুত এই সংকটের অবসান হবে এবং দায়িত্বশীল কর্তৃপক্ষ স্বচ্ছতার সাথে বিষয়টি সুরাহা করবেন।
                </p>
              </>
            )}
          </div>

          {/* Interactive Social Sharing & Likes */}
          <div className="flex flex-wrap items-center justify-between pt-4 border-t border-neutral-200 dark:border-neutral-800 gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setLiked(!liked);
                  setLikesCount(liked ? likesCount - 1 : likesCount + 1);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold transition cursor-pointer ${liked
                  ? 'bg-red-600 text-white'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200'
                  }`}
              >
                <ThumbsUp className="w-4 h-4" />
                <span>{likesCount} পছন্দ</span>
              </button>

              <button
                onClick={handleCopyLink}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 text-xs font-semibold text-neutral-700 dark:text-neutral-300 transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'লিংক কপি হয়েছে' : 'লিংক কপি'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 text-xs">
              <span>শেয়ার করুন:</span>
              <button
                onClick={() => alert('ফেসবুকে শেয়ার করা হয়েছে')}
                className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center hover:opacity-90 cursor-pointer"
              >
                <Facebook className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => alert('টুইটারে শেয়ার করা হয়েছে')}
                className="w-7 h-7 rounded-full bg-sky-500 text-white flex items-center justify-center hover:opacity-90 cursor-pointer"
              >
                <Twitter className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800">
              <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-3">
                এই বিষয়ের আরও সংবাদ
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {related.map((r) => (
                  <div
                    key={r.id}
                    onClick={() => onSelectRelated(r)}
                    className="p-3 rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-850 hover:border-red-500 transition cursor-pointer"
                  >
                    <h4 className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 line-clamp-2 hover:text-red-600">
                      {r.title}
                    </h4>
                    <span className="text-[10px] text-neutral-400 mt-2 block">
                      {r.publishedAt}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
