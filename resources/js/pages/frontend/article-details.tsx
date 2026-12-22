import { useDarkMode } from '@/hooks/use-dark-mode';
import { Head, Link, router, usePage } from '@inertiajs/react';
import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Clock,
  Volume2,
  VolumeX,
  Bookmark,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  MessageCircle,
  Copy,
  Check,
  ThumbsUp
} from 'lucide-react';
import { NewsArticle, PublicComment } from './../../types/news';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AdSlot } from './components/AdSlot';
import { CommentsSection } from './components/CommentsSection';
import { YouTubeEmbed } from './components/YouTubeModal';
import { SearchModal } from './components/SearchModal';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { LiveTvModal } from './components/LiveTvModal';
import { ScrollReveal } from './components/ScrollReveal';

interface ArticleDetailsProps {
  article: NewsArticle | null;
  relatedArticles: NewsArticle[];
  comments?: PublicComment[];
}

export default function ArticleDetails({ article, relatedArticles, comments = [] }: ArticleDetailsProps) {
  const { site } = usePage<{ site?: { site_name: string } }>().props;
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(148);
  const [bookmarked, setBookmarked] = useState(false);
  const [activeCategory] = useState<string>(article?.category ?? 'all');
  const [darkMode, setDarkMode] = useDarkMode();
  const [language, setLanguage] = useState<'bn' | 'en'>('bn');
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [bookmarksOpen, setBookmarksOpen] = useState<boolean>(false);
  const [liveTvOpen, setLiveTvOpen] = useState<boolean>(false);
  const [savedArticles, setSavedArticles] = useState<NewsArticle[]>([]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSelectArticle = (a: NewsArticle) => {
    router.visit(`/article/${a.id}`);
  };

  const handleSelectCategory = (catId: string) => {
    router.visit(catId === 'all' ? '/' : `/category/${catId}`);
  };

  const handleRemoveBookmark = (id: string) => {
    setSavedArticles((prev) => prev.filter((a) => a.id !== id));
  };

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

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleToggleBookmark = () => {
    setBookmarked(!bookmarked);
    if (article) {
      setSavedArticles((prev) => {
        const exists = prev.some((a) => a.id === article.id);
        return bookmarked
          ? prev.filter((a) => a.id !== article.id)
          : exists ? prev : [article, ...prev];
      });
    }
    // In a real app, this would make an API call
  };

  const entryTime = article?.publishedAtIso
    ? new Intl.DateTimeFormat('bn-BD', { dateStyle: 'long', timeStyle: 'short' }).format(
      new Date(article.publishedAtIso)
    )
    : null;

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

  if (!article) {
    return (
      <>
        <Head>
          <title>{`সংবাদ পাওয়া যায়নি - ${site?.site_name ?? ''}`}</title>
        </Head>
        <div className="min-h-screen bg-[#f4f5f7] dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-sans antialiased flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">সংবাদ পাওয়া যায়নি</h1>
            <Link href="/" className="text-red-600 hover:underline">
              মূল পাতায় ফিরে যান
            </Link>
          </div>
        </div>
      </>
    );
  }

  // Guarded because SSR has no window.
  const pageUrl = typeof window === 'undefined' ? '' : window.location.href;
  const u = encodeURIComponent(pageUrl);
  const t = encodeURIComponent(article.title);
  const shareLinks = [
    { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, Icon: Facebook, color: 'bg-blue-600' },
    { label: 'WhatsApp', href: `https://wa.me/?text=${t}%20${u}`, Icon: MessageCircle, color: 'bg-green-600' },
    { label: 'Twitter', href: `https://twitter.com/intent/tweet?text=${t}&url=${u}`, Icon: Twitter, color: 'bg-sky-500' },
    { label: 'Instagram', href: 'https://www.instagram.com/', Icon: Instagram, color: 'bg-pink-600' },
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, Icon: Linkedin, color: 'bg-blue-700' },
  ];

  return (
    <>
      <Head>
        <title>{`${article.title} - ${site?.site_name ?? ''}`}</title>
      </Head>

      <div className="min-h-screen bg-[#f4f5f7] dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-sans antialiased pb-14">

        {/* Site Header */}
        <Header
          onSelectCategory={handleSelectCategory}
          activeCategory={activeCategory}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenBookmarks={() => setBookmarksOpen(true)}
          bookmarksCount={savedArticles.length}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
          language={language}
          onToggleLanguage={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
          onOpenLiveTv={() => setLiveTvOpen(true)}
        />

        {/* Top Navigation Bar */}


        {/* Article Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">

          {/* Category & Time */}
          <ScrollReveal>
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded">
                {article.categoryName}
              </span>
              <span className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.publishedAt}
              </span>
              {entryTime && (
                <span className="text-[11px] text-neutral-400 dark:text-neutral-500">
                  এন্ট্রি সময়: {entryTime}
                </span>
              )}
            </div>
          </ScrollReveal>

          {/* Headline & Kicker */}
          <ScrollReveal delay={80}>
            <div>
              {article.kicker && (
                <span className="text-sm sm:text-base font-bold text-red-600 block mb-1">
                  {article.kicker}
                </span>
              )}
              <h1 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white leading-tight">
                {article.title}
              </h1>
              <div className="flex flex-wrap items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 mt-3 pt-3 border-t border-neutral-200 dark:border-neutral-800">
                <span>প্রতিবেদক: <strong className="text-neutral-800 dark:text-neutral-200">{article.author || `${site?.site_name ?? '৭১ বাংলা'} ডেস্ক`}</strong></span>
                <span>পাঠের আনুমানিক সময়: {article.readTime || '২ মিনিট'}</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Audio News Reader Widget */}
          <ScrollReveal delay={160}>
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
          </ScrollReveal>

          {/* Featured Image */}
          {article.imageUrl && (
            <ScrollReveal delay={240}>
              <div className="rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full max-h-[500px] object-cover"
                />
                <div className="p-2 text-center text-xs text-neutral-500 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-950">
                  ছবি:
                </div>
              </div>
            </ScrollReveal>
          )}

          {/* YouTube video attached to the article */}
          {article.videoId && (
            <ScrollReveal delay={280}>
              <YouTubeEmbed youtubeId={article.videoId} title={article.title} />
            </ScrollReveal>
          )}

          {/* Article Body Prose */}
          <ScrollReveal delay={320}>
            <div className={`space-y-4 font-normal text-neutral-800 dark:text-neutral-200 ${getFontSizeClass()}`}>
              {article.content ? (
                article.content.map((p, i) =>
                  p.trimStart().startsWith('<') ? (
                    // HTML is sanitized on save (App\Support\ArticleHtml); older articles are plain text.
                    <div key={i} className="rich-content leading-relaxed" dangerouslySetInnerHTML={{ __html: p }} />
                  ) : (
                    <p key={i} className="leading-relaxed">
                      {p}
                    </p>
                  )
                )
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
          </ScrollReveal>

          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pb-4">
              {article.tags.map((t) => (
                <Link
                  key={t.slug}
                  href={`/archive?tag=${encodeURIComponent(t.slug)}`}
                  className="rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-red-600 hover:text-white px-3 py-1 text-xs font-semibold text-neutral-700 dark:text-neutral-300 transition"
                >
                  #{t.name}
                </Link>
              ))}
            </div>
          )}

          {/* Interactive Social Sharing & Likes */}
          <ScrollReveal delay={400}>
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
                {shareLinks.map(({ label, href, Icon, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    // Instagram has no web share link: copy the article link so it can be pasted there.
                    onClick={label === 'Instagram' ? handleCopyLink : undefined}
                    title={label === 'Instagram' ? 'লিংক কপি করে ইনস্টাগ্রাম খুলুন' : label}
                    aria-label={label}
                    className={`w-7 h-7 rounded-full ${color} text-white flex items-center justify-center hover:opacity-90`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <AdSlot placement="article" />

          {/* Reader comments (guest comments are moderated) */}
          <CommentsSection slug={article.id} comments={comments} />

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <ScrollReveal delay={480}>
              <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-3">
                  এই বিষয়ের আরও সংবাদ
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {relatedArticles.map((r) => (
                    <Link
                      key={r.id}
                      href={`/article/${r.id}`}
                      className="p-3 rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-850 hover:border-red-500 transition cursor-pointer block"
                    >
                      <h4 className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 line-clamp-2 hover:text-red-600">
                        {r.title}
                      </h4>
                      <span className="text-[10px] text-neutral-400 mt-2 block">
                        {r.publishedAt}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          )}

        </div>

        {/* Site Footer */}
        <Footer onSelectCategory={handleSelectCategory} />

        {/* Bottom Ad */}
        <AdSlot placement="sticky_bottom" />

      </div>

      {/* Modals & Drawers */}
      <LiveTvModal
        isOpen={liveTvOpen}
        onClose={() => setLiveTvOpen(false)}
      />
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectArticle={handleSelectArticle}
      />
      <BookmarksDrawer
        isOpen={bookmarksOpen}
        onClose={() => setBookmarksOpen(false)}
        savedArticles={savedArticles}
        onSelectArticle={handleSelectArticle}
        onRemoveBookmark={handleRemoveBookmark}
        onClearAll={() => setSavedArticles([])}
      />
    </>
  );
}
