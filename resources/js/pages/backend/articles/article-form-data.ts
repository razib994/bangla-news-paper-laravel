export interface ArticleFormData {
    [key: string]: string | number | boolean | File | null | undefined;
    title: string;
    slug: string;
    kicker: string;
    excerpt: string;
    content: string;
    tags: string;
    category: string;
    category_name: string;
    division: string;
    district: string;
    upazila: string;
    image: File | null;
    image_url: string;
    video_url: string;
    status: string;
    author: string;
    read_time: string;
    views: number | string;
    comments_count: number | string;
    is_lead: boolean;
    is_top: boolean;
    is_breaking: boolean;
    is_live: boolean;
    published_at: string;
}

export const emptyForm: ArticleFormData = {
    title: '',
    slug: '',
    kicker: '',
    excerpt: '',
    content: '',
    tags: '',
    category: 'national',
    category_name: '',
    division: '',
    district: '',
    upazila: '',
    image: null,
    image_url: '',
    video_url: '',
    status: 'published',
    author: '',
    read_time: '',
    views: 0,
    comments_count: 0,
    is_lead: false,
    is_top: false,
    is_breaking: false,
    is_live: false,
    published_at: '',
};

export interface BackendArticle {
    id: number;
    title?: string;
    slug?: string;
    kicker?: string | null;
    excerpt?: string | null;
    content?: string[] | string | null;
    tags?: { name: string }[];
    category?: string;
    category_name?: string;
    division?: string | null;
    district?: string | null;
    upazila?: string | null;
    image_url?: string | null;
    video_url?: string | null;
    status?: string;
    author?: string | null;
    read_time?: string | null;
    views?: number;
    comments_count?: number;
    is_lead?: boolean;
    is_top?: boolean;
    is_breaking?: boolean;
    is_live?: boolean;
    published_at?: string | null;
}

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Stored blocks are HTML; older articles hold plain-text paragraphs, which become <p>. */
function contentToHtml(content?: string[] | string | null): string {
    const blocks = Array.isArray(content) ? content : content ? [content] : [];
    return blocks.map((b) => (b.trimStart().startsWith('<') ? b : `<p>${escapeHtml(b)}</p>`)).join('');
}

export function articleToForm(article: BackendArticle): ArticleFormData {
    return {
        title: article.title ?? '',
        slug: article.slug ?? '',
        kicker: article.kicker ?? '',
        excerpt: article.excerpt ?? '',
        content: contentToHtml(article.content),
        tags: (article.tags ?? []).map((t) => t.name).join(','),
        category: article.category ?? 'national',
        category_name: article.category_name ?? '',
        division: article.division ?? '',
        district: article.district ?? '',
        upazila: article.upazila ?? '',
        image: null,
        image_url: article.image_url ?? '',
        video_url: article.video_url ?? '',
        status: article.status ?? 'published',
        author: article.author ?? '',
        read_time: article.read_time ?? '',
        views: article.views ?? 0,
        comments_count: article.comments_count ?? 0,
        is_lead: !!article.is_lead,
        is_top: !!article.is_top,
        is_breaking: !!article.is_breaking,
        is_live: !!article.is_live,
        published_at: article.published_at ? article.published_at.slice(0, 16) : '',
    };
}
