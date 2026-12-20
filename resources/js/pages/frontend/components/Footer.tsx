import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
  Facebook,
  Youtube,
  Twitter,
  Instagram,
  Linkedin,
  Phone,
  Mail,
  MapPin,
  ChevronUp
} from 'lucide-react';

interface FooterProps {
  onSelectCategory: (category: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  const { categories = [], site, footerPages = [] } = usePage().props as {
    footerPages?: { slug: string; title: string }[];
    categories?: { id: string; name: string; en: string }[];
    site?: Record<string, string>;
  };
  const s = site ?? {};
  const socials = [
    { url: s.facebook_url, Icon: Facebook, label: 'Facebook', hover: 'hover:bg-blue-600' },
    { url: s.youtube_url, Icon: Youtube, label: 'YouTube', hover: 'hover:bg-red-600' },
    { url: s.twitter_url, Icon: Twitter, label: 'Twitter', hover: 'hover:bg-sky-500' },
    { url: s.instagram_url, Icon: Instagram, label: 'Instagram', hover: 'hover:bg-pink-600' },
    { url: s.linkedin_url, Icon: Linkedin, label: 'LinkedIn', hover: 'hover:bg-blue-700' },
  ].filter((x) => x.url);

  const mid = Math.ceil(categories.length / 2);
  const footerCategoriesA = categories.slice(0, mid);
  const footerCategoriesB = categories.slice(mid);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-neutral-900 text-neutral-300 border-t-4 border-red-600 mt-12">
      {/* Top Links & Back to Top Bar */}
      <div className="border-b border-neutral-800 py-4 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img
              src={s.footer_logo ?? '/assets/images/logo/logo.png'}
              alt={s.site_name ?? 'Logo'}
              className="h-12 w-auto object-contain"
            />
            {s.tagline && <span className="hidden sm:inline text-xs text-neutral-400 border-l border-neutral-700 pl-3">{s.tagline}</span>}
          </div>

          <div className="flex items-center gap-3">
            {socials.length > 0 && (
              <>
                <span className="text-xs text-neutral-400 hidden sm:inline">অনুসরণ করুন:</span>
                <div className="flex items-center gap-2">
                  {socials.map(({ url, Icon, label, hover }) => (
                    <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className={`w-8 h-8 rounded bg-neutral-800 ${hover} flex items-center justify-center text-white transition`}>
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </>
            )}

            <button
              onClick={scrollToTop}
              className="ml-4 flex items-center gap-1 bg-neutral-800 hover:bg-neutral-700 text-white px-3 py-1.5 rounded text-xs transition cursor-pointer"
            >
              <span>উপরে যান</span>
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Sitemap & Info Grid */}
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-xs">

        {/* Col 1: Editorial Info */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white border-b border-red-600 pb-1.5 inline-block">
            সম্পাদকীয় পরিষদ
          </h4>
          {s.editor_name && (
            <p className="text-neutral-400">
              ভারপ্রাপ্ত সম্পাদক: <strong className="text-white">{s.editor_name}</strong>
            </p>
          )}
          {s.publisher_name && (
            <p className="text-neutral-400">
              প্রকাশক: <strong className="text-white">{s.publisher_name}</strong>
            </p>
          )}
          <div className="pt-2 space-y-1.5 text-neutral-400">
            {s.address && (
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>{s.address}</span>
              </div>
            )}
            {s.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <span>{s.phone}</span>
              </div>
            )}
            {s.email && (
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <a href={`mailto:${s.email}`}>{s.email}</a>
              </div>
            )}
          </div>
        </div>

        {/* Col 2: Categories A */}
        <div className="space-y-2">
          <h4 className="text-sm font-bold text-white border-b border-red-600 pb-1.5 inline-block">
            প্রধান বিভাগ
          </h4>
          <ul className="space-y-1.5 text-neutral-400">
            {footerCategoriesA.map((cat) => (
              <li key={cat.id}>
                <button onClick={() => onSelectCategory(cat.id)} className="hover:text-red-500 cursor-pointer">
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Categories B */}
        <div className="space-y-2">
          <h4 className="text-sm font-bold text-white border-b border-red-600 pb-1.5 inline-block">
            অন্যান্য বিভাগ
          </h4>
          <ul className="space-y-1.5 text-neutral-400">
            {footerCategoriesB.map((cat) => (
              <li key={cat.id}>
                <button onClick={() => onSelectCategory(cat.id)} className="hover:text-red-500 cursor-pointer">
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Institutional links */}
        <div className="space-y-2">
          <h4 className="text-sm font-bold text-white border-b border-red-600 pb-1.5 inline-block">
            প্রতিষ্ঠান ও নীতি
          </h4>
          <ul className="space-y-1.5 text-neutral-400">
            {footerPages.map((p) => (
              <li key={p.slug}>
                <Link href={`/page/${p.slug}`} className="hover:text-red-500 cursor-pointer">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-neutral-950 py-4 px-4 text-center text-[11px] text-neutral-500 border-t border-neutral-800/80">
        <p>{s.copyright_text}</p>
      </div>
    </footer>
  );
};
