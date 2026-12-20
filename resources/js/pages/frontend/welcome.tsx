import { Head, Link, usePage, router } from '@inertiajs/react';

import {
    Header
} from './components/Header';
import {
    HeroSection
} from './components/HeroSection';
import {
    ForYouAndLatest
} from './components/ForYouAndLatest';
import {
    DeshJudeSection
} from './components/DeshJudeSection';
import {
    ShortsSection
} from './components/ShortsSection';
import {
    DualCategoryBlock
} from './components/DualCategoryBlock';
import {
    AdSlot
} from './components/AdSlot';
import { YouTubeModal } from './components/YouTubeModal';
import { type DivisionStat } from './components/DivisionMap';
import {
    OpinionSection
} from './components/OpinionSection';
import {
    VideoSection
} from './components/VideoSection';
import {
    TriCategorySection
} from './components/TriCategorySection';
import {
    BottomCategorySection
} from './components/BottomCategorySection';
import {
    Footer
} from './components/Footer';
import {
    ShortsModal
} from './components/ShortsModal';
import {
    LiveTvModal
} from './components/LiveTvModal';
import {
    SearchModal
} from './components/SearchModal';
import {
    BookmarksDrawer
} from './components/BookmarksDrawer';
import {
    ScrollReveal
} from './components/ScrollReveal';

import {
    NewsArticle,
    YoutubeVideo,
    OpinionColumn
} from './../../types/news';

import {
    leadArticles,
    heroBottomStrip,
    rightSidebarTopStories,
    forYouStories,
    latestBreakingList,
    deshJudeStories,
    nationalCategoryStories,
    healthCategoryStories,
    economyCategoryStories,
    jobsList,
    internationalCategoryStories,
    diasporaStories,
    entertainmentStories,
    lifestyleStories,
    sportsStories,
    featureStories,
    specialReportStories,
    lawStories,
    literatureStories,
    educationStories,
    techStories,
    religionStories,
    humanityStories,
    chittagongStories
} from './../../newsData';
import { useEffect, useState } from 'react';
import { SharedData } from '@/types';

interface HomeProps extends SharedData {
    articlesByCategory?: Record<string, NewsArticle[]>;
    leadArticles?: NewsArticle[];
    latestArticles?: NewsArticle[];
    breakingArticles?: NewsArticle[];
    allArticles?: NewsArticle[];
    videos?: YoutubeVideo[];
    shorts?: YoutubeVideo[];
    divisionStats?: DivisionStat[];
}

export default function Welcome() {
    const [activeCategory, setActiveCategory] = useState<string>('all');
    const [darkMode, setDarkMode] = useState<boolean>(false);
    const [language, setLanguage] = useState<'bn' | 'en'>('bn');
    const {
        auth,
        site,
        articlesByCategory = {},
        leadArticles: dbLeadArticles = [],
        latestArticles: dbLatestArticles = [],
        breakingArticles: dbBreakingArticles = [],
        allArticles: dbAllArticles = [],
        videos = [],
        shorts = [],
        divisionStats = [],
    } = usePage<HomeProps>().props;

    // Modals state
    const [activeVideo, setActiveVideo] = useState<YoutubeVideo | null>(null);
    const [selectedShort, setSelectedShort] = useState<YoutubeVideo | null>(null);
    const [liveTvOpen, setLiveTvOpen] = useState<boolean>(false);
    const [searchOpen, setSearchOpen] = useState<boolean>(false);
    const [bookmarksOpen, setBookmarksOpen] = useState<boolean>(false);

    // Bookmarked articles
    const [savedArticles, setSavedArticles] = useState<NewsArticle[]>([]);

    // Handle article selection - navigate to details page
    const handleSelectArticle = (article: NewsArticle) => {
        router.visit(`/article/${article.id}`);
    };

    // DB-driven data with static fallback
    const cat = (name: string, fallback: NewsArticle[]): NewsArticle[] =>
        articlesByCategory[name] && articlesByCategory[name].length > 0
            ? articlesByCategory[name]
            : fallback;

    const national = cat('national', nationalCategoryStories);
    const health = cat('health', healthCategoryStories);
    const economy = cat('economy', economyCategoryStories);
    const international = cat('international', internationalCategoryStories);
    const diaspora = cat('diaspora', diasporaStories);
    const entertainment = cat('entertainment', entertainmentStories);
    const lifestyle = cat('lifestyle', lifestyleStories);
    const sports = cat('sports', sportsStories);
    const feature = cat('feature', featureStories);
    const special = cat('special', specialReportStories);
    const law = cat('law', lawStories);
    const religion = articlesByCategory['religion'];
    const humanity = articlesByCategory['humanity'];
    const chittagong = articlesByCategory['chittagong'];
    const literature = articlesByCategory['literature'];
    const education = articlesByCategory['education'];
    const tech = articlesByCategory['tech'];
    const country = articlesByCategory['country'];

    // Collect all articles for search & related lookups
    const allArticles: NewsArticle[] = [
        ...leadArticles,
        ...heroBottomStrip,
        ...rightSidebarTopStories,
        ...forYouStories,
        ...latestBreakingList,
        ...deshJudeStories,
        ...nationalCategoryStories,
        ...healthCategoryStories,
        ...economyCategoryStories,
        ...internationalCategoryStories,
        ...diasporaStories,
        ...entertainmentStories,
        ...lifestyleStories,
        ...sportsStories,
        ...featureStories,
        ...specialReportStories,
        ...lawStories,
        ...literatureStories,
        ...educationStories,
        ...techStories,
        ...religionStories,
        ...humanityStories,
        ...chittagongStories
    ];

    const searchArticles: NewsArticle[] = dbAllArticles.length > 0 ? dbAllArticles : allArticles;

    // Dark mode class toggle
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    const handleToggleBookmark = (article: NewsArticle) => {
        setSavedArticles((prev) => {
            const exists = prev.some((a) => a.id === article.id);
            if (exists) {
                return prev.filter((a) => a.id !== article.id);
            } else {
                return [article, ...prev];
            }
        });
    };

    const handleRemoveBookmark = (id: string) => {
        setSavedArticles((prev) => prev.filter((a) => a.id !== id));
    };

    const handleSelectCategory = (catId: string) => {
        setActiveCategory(catId);
        router.visit(catId === 'all' ? '/' : `/category/${catId}`);
    };

    return (
        <>
            <Head>
                <title>{site?.tagline ? `${site.site_name} - ${site.tagline}` : (site?.site_name ?? 'News')}</title>
            </Head>
            <div className="min-h-screen bg-[#f4f5f7] dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-sans antialiased selection:bg-red-600 selection:text-white pb-14">

                {/* 1. Header with Ad, Utility Strip, Logo, Navigation & Ticker */}
                <Header
                    headlines={dbBreakingArticles.length > 0 ? dbBreakingArticles.map((a) => a.title) : undefined}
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

                {/* Main Content Area */}
                <main className="space-y-2">

                    {/* 2. Hero 3-Column Section */}
                    <ScrollReveal>
                    <HeroSection
                        leadArticles={dbLeadArticles.length >= 9 ? dbLeadArticles : undefined}
                        bottomStrip={dbLatestArticles.length > 0 ? dbLatestArticles.slice(0, 4) : undefined}
                        sidebarStories={dbLatestArticles.length > 4 ? dbLatestArticles.slice(4, 9) : undefined}
                        onSelectArticle={handleSelectArticle}
                        onBookmarkArticle={handleToggleBookmark}
                        bookmarkedIds={savedArticles.map((a) => a.id)}
                        onOpenLiveTv={() => setLiveTvOpen(true)}
                    />
                    </ScrollReveal>

                    {/* 3. Middle Banner Ad: Bashundhara City Shopping Mall */}
                    <AdSlot placement="home_top" />

                    {/* 4. "আপনার জন্য" (For You) & "সর্বশেষ" (Latest) Section */}
                    <ScrollReveal delay={80}>
                    <ForYouAndLatest
                        forYou={dbLatestArticles.length > 0 ? dbLatestArticles.slice(0, 8) : undefined}
                        latest={dbBreakingArticles.length > 0 ? dbBreakingArticles : undefined}
                        onSelectArticle={handleSelectArticle}
                    />
                    </ScrollReveal>

                    {/* 5. "দেশজুড়ে" (Across the Country) Section with Bangladesh Map */}
                    <ScrollReveal delay={120}>
                    <div id="category-section-country">
                        <DeshJudeSection
                            stories={country}
                            onSelectArticle={handleSelectArticle}
                            divisionStats={divisionStats}
                        />
                    </div>
                    </ScrollReveal>

                    {/* 6. Middle Banner Ad: Italiano Opal Ware */}
                    <AdSlot placement="home_middle" />

                    {/* 7. "শর্টস" (Shorts) Section */}
                    <ScrollReveal delay={160}>
                    <ShortsSection
                        shorts={shorts}
                        onSelectShort={(short) => setSelectedShort(short)}
                    />
                    </ScrollReveal>

                    {/* 8. Dual Category: জাতীয় (National) & স্বাস্থ্য (Health) */}
                    <ScrollReveal delay={200}>
                    <div id="category-section-national">
                        <DualCategoryBlock
                            leftTitle="জাতীয়"
                            leftCategory="national"
                            leftLead={national[0]}
                            leftStories={national.slice(1)}
                            rightTitle="স্বাস্থ্য ও চিকিৎসা"
                            rightCategory="health"
                            rightLead={undefined}
                            rightStories={health}
                            onSelectArticle={handleSelectArticle}
                            onSelectCategory={handleSelectCategory}
                        />
                    </div>
                    </ScrollReveal>

                    {/* 9. Full-Width Citytouch Banking App Red Ad Banner */}
                    <AdSlot placement="home_bottom" />

                    {/* 10. Dual Category: অর্থনীতি (Economy) & জাগো জবস (Jago Jobs) */}
                    <ScrollReveal delay={240}>
                    <div id="category-section-economy">
                        <DualCategoryBlock
                            leftTitle="অর্থনীতি ও বাণিজ্য"
                            leftCategory="economy"
                            leftLead={economy[0]}
                            leftStories={economy.slice(1)}
                            rightTitle="জাগো জবস"
                            rightCategory="jobs"
                            rightJobs={jobsList}
                            onSelectArticle={handleSelectArticle}
                            onSelectCategory={handleSelectCategory}
                        />
                    </div>
                    </ScrollReveal>

                    {/* 11. Dual Category: আন্তর্জাতিক (International) & প্রবাসী (Expatriates) */}
                    <ScrollReveal delay={280}>
                    <div id="category-section-international">
                        <DualCategoryBlock
                            leftTitle="আন্তর্জাতিক"
                            leftCategory="international"
                            leftLead={international[0]}
                            leftStories={international.slice(1)}
                            rightTitle="প্রবাস ও রেমিট্যান্স"
                            rightCategory="diaspora"
                            rightLead={undefined}
                            rightStories={diaspora}
                            onSelectArticle={handleSelectArticle}
                            onSelectCategory={handleSelectCategory}
                        />
                    </div>
                    </ScrollReveal>

                    {/* 12. Dual Category: বিনোদন (Entertainment) & লাইফস্টাইল (Lifestyle) */}
                    <ScrollReveal delay={320}>
                    <div id="category-section-entertainment">
                        <DualCategoryBlock
                            leftTitle="বিনোদন ও সংস্কৃতি"
                            leftCategory="entertainment"
                            leftLead={entertainment[0]}
                            leftStories={entertainment.slice(1)}
                            rightTitle="লাইফস্টাইল ও রূপচর্চা"
                            rightCategory="lifestyle"
                            rightLead={undefined}
                            rightStories={lifestyle}
                            onSelectArticle={handleSelectArticle}
                            onSelectCategory={handleSelectCategory}
                        />
                    </div>
                    </ScrollReveal>

                    {/* 13. Dual Category: খেলাধুলা (Sports) & ফিচার (Features) */}
                    <ScrollReveal delay={360}>
                    <div id="category-section-sports">
                        <DualCategoryBlock
                            leftTitle="খেলাধুলা"
                            leftCategory="sports"
                            leftLead={sports[0]}
                            leftStories={sports.slice(1)}
                            rightTitle="ফিচার ও ঐতিহ্য"
                            rightCategory="feature"
                            rightLead={undefined}
                            rightStories={feature}
                            onSelectArticle={handleSelectArticle}
                            onSelectCategory={handleSelectCategory}
                        />
                    </div>
                    </ScrollReveal>
                    {/* 14. Dual Category: বিশেষ প্রতিবেদন (Special Reports) & আইন-আদালত (Law & Courts) */}
                    <ScrollReveal delay={400}>
                    <div id="category-section-special">
                        <DualCategoryBlock
                            leftTitle="বিশেষ প্রতিবেদন"
                            leftCategory="special"
                            leftLead={special[0]}
                            leftStories={special.slice(1)}
                            rightTitle="আইন-আদালত"
                            rightCategory="law"
                            rightLead={undefined}
                            rightStories={law}
                            onSelectArticle={handleSelectArticle}
                            onSelectCategory={handleSelectCategory}
                        />
                    </div>
                    </ScrollReveal>

                    {/* 15. "মতামত" (Opinion / Columns) Section */}
                    <ScrollReveal delay={440}>
                    <div id="category-section-opinion">
                        <OpinionSection
                            onSelectOpinion={(op) => {
                                // Navigate to article details page with opinion data
                                router.visit(`/article/${op.id}`);
                            }}
                        />
                    </div>
                    </ScrollReveal>

                    {/* 16. "ভিডিও" (Videos) Section */}
                    <ScrollReveal delay={480}>
                    <div id="category-section-video">
                        <VideoSection
                            videos={videos}
                            onSelectVideo={(vid) => setActiveVideo(vid)}
                        />
                    </div>
                    </ScrollReveal>

                    {/* 17. 3-Column Subcategories: সাহিত্য (Literature) | শিক্ষা (Education) | তথ্যপ্রযুক্তি (Tech) */}
                    <ScrollReveal delay={520}>
                    <TriCategorySection
                        literature={literature}
                        education={education}
                        tech={tech}
                        onSelectArticle={handleSelectArticle}
                        onSelectCategory={handleSelectCategory}
                    />
                    </ScrollReveal>

                    {/* 18. Bottom Categories: ধর্ম (Religion), জাগো মানবতা (Humanity), চট্টগ্রাম (Chittagong) */}
                    <ScrollReveal delay={560}>
                    <BottomCategorySection
                        religion={religion}
                        humanity={humanity}
                        chittagong={chittagong}
                        onSelectArticle={handleSelectArticle}
                        onSelectCategory={handleSelectCategory}
                    />
                    </ScrollReveal>

                </main>

                {/* 19. Comprehensive Authentic Footer */}
                <Footer onSelectCategory={handleSelectCategory} />

                {/* 20. Floating Sticky Bottom Ad: Fresh Milk */}
                <AdSlot placement="sticky_bottom" />

                {/* ================= MODALS ================= */}

                <YouTubeModal video={activeVideo} onClose={() => setActiveVideo(null)} />

                {/* Full Shorts Reel Modal */}
                <ShortsModal
                    short={selectedShort}
                    shorts={shorts}
                    onClose={() => setSelectedShort(null)}
                    onSelectShort={(s) => setSelectedShort(s)}
                />

                {/* Live TV Broadcast Modal */}
                <LiveTvModal
                    isOpen={liveTvOpen}
                    onClose={() => setLiveTvOpen(false)}
                />

                {/* Live Search Modal */}
                <SearchModal
                    isOpen={searchOpen}
                    onClose={() => setSearchOpen(false)}
                    articles={searchArticles}
                    onSelectArticle={handleSelectArticle}
                />

                {/* Bookmarked Saved Articles Drawer */}
                <BookmarksDrawer
                    isOpen={bookmarksOpen}
                    onClose={() => setBookmarksOpen(false)}
                    savedArticles={savedArticles}
                    onSelectArticle={handleSelectArticle}
                    onRemoveBookmark={handleRemoveBookmark}
                    onClearAll={() => setSavedArticles([])}
                />

            </div>
        </>
    );
}

