export type CategoryId =
  | 'latest'
  | 'national'
  | 'politics'
  | 'country'
  | 'economy'
  | 'international'
  | 'sports'
  | 'entertainment'
  | 'jobs'
  | 'video'
  | 'health'
  | 'lifestyle'
  | 'feature'
  | 'special'
  | 'law'
  | 'opinion'
  | 'tech'
  | 'education'
  | 'literature'
  | 'religion'
  | 'humanity'
  | 'chittagong';

export interface NewsArticle {
  id: string;
  title: string;
  kicker?: string;
  excerpt?: string;
  content?: string[];
  tags?: { slug: string; name: string }[];
  category: CategoryId;
  categoryName: string;
  division?: 'dhaka' | 'chittagong' | 'rajshahi' | 'khulna' | 'barishal' | 'sylhet' | 'rangpur' | 'mymensingh';
  district?: string;
  upazila?: string;
  imageUrl?: string;
  publishedAt: string;
  publishedAtIso?: string | null;
  author?: string;
  readTime?: string;
  views?: number;
  isLead?: boolean;
  isTop?: boolean;
  imageCredit?: string | null;
  isBreaking?: boolean;
  isLive?: boolean;
  commentsCount?: number;
  videoId?: string | null;
}

export interface VideoItem {
  id: string;
  title: string;
  duration: string;
  thumbnailUrl: string;
  publishedAt: string;
  views: string;
  category: string;
}

export interface ShortReel {
  id: string;
  title: string;
  duration: string;
  views: string;
  likes: string;
  thumbnailGradient: string;
  author: string;
}

export interface OpinionColumn {
  id: string;
  title: string;
  quote: string;
  author: string;
  designation: string;
  authorAvatar: string;
  publishedAt: string;
  readTime: string;
}

export interface JobItem {
  id: string;
  company: string;
  title: string;
  salary: string;
  location: string;
  logoUrl?: string;
  deadline: string;
}

export interface AdItem {
  id: number;
  type: 'image' | 'text';
  placement: string;
  imageUrl?: string | null;
  headline: string;
  description?: string | null;
  ctaLabel?: string | null;
  bgColor?: string | null;
  hasLink: boolean;
  clickUrl?: string | null;
}

export interface YoutubeVideo {
  id: number;
  title: string;
  youtubeId: string;
  thumbnailUrl: string;
  duration?: string | null;
  category?: string | null;
  publishedAt?: string | null;
  isFeatured?: boolean;
  type?: 'video' | 'short';
}

export interface PublicComment {
  id: number;
  name: string;
  body: string;
  createdAt: string;
  replies: PublicComment[];
}
