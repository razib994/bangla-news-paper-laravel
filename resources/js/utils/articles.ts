import { NewsArticle, OpinionColumn, VideoItem } from '../types/news';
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
    chittagongStories,
    opinionColumns,
    videoList
} from '../newsData';

const ARTICLE_ARRAYS: NewsArticle[][] = [
    leadArticles,
    heroBottomStrip,
    rightSidebarTopStories,
    forYouStories,
    latestBreakingList,
    deshJudeStories,
    nationalCategoryStories,
    healthCategoryStories,
    economyCategoryStories,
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
];

export function opinionToArticle(op: OpinionColumn): NewsArticle {
    return {
        id: op.id,
        title: op.title,
        category: 'opinion',
        categoryName: 'মতামত',
        author: `${op.author} (${op.designation})`,
        publishedAt: op.publishedAt,
        readTime: op.readTime,
        excerpt: op.quote,
        content: [
            op.quote,
            'সমাজে যখন গণতান্ত্রিক মূল্যবোধ ও চিন্তার স্বাধীনতা সংকুচিত হয়, তখন লেখক ও বুদ্ধিজীবীদের দায়িত্ব বহুগুণে বৃদ্ধি পায়। যেকোনো স্থায়ী রূপান্তরের মূলে থাকে সহনশীলতা ও বস্তুনিষ্ঠ বিশ্লেষণ।',
            'আমাদের বর্তমান শাসনকাঠামোয় নতুন সম্ভাবনা ও সংকট দুটিই সমান্তরালভাবে বিরাজমান। এটিকে যথাযথভাবে অনুধাবন করে এগিয়ে যাওয়াই এখন সবচেয়ে বড় জাতীয় অগ্রাধিকার।'
        ]
    };
}

export function videoToArticle(vid: VideoItem): NewsArticle {
    return {
        id: vid.id,
        title: vid.title,
        category: 'video',
        categoryName: 'ভিডিও প্রতিবেদন',
        imageUrl: vid.thumbnailUrl,
        publishedAt: vid.publishedAt,
        readTime: vid.duration,
        excerpt: `ভিডিও প্রতিবেদন: ${vid.title}। জাগো নিউজ ডিজিটাল মাল্টিমিডিয়া টিম কর্তৃক সংগৃহীত ও প্রযোজিত।`,
        content: [
            `এই ভিডিও প্রতিবেদনে তুলে ধরা হয়েছে: ${vid.title}।`,
            'জাগো নিউজ ২৪ ডিজিটাল টিম ঘটনার মূল কারণ অনুসন্ধান করতে সরেজমিনে তথ্যানুসন্ধান করেছে। প্রত্যক্ষদর্শীদের বক্তব্য ও বিশেষজ্ঞদের বিশ্লেষণ নিয়ে তৈরি এই বিশেষ প্রতিবেদন।'
        ]
    };
}

export function getAllArticles(): NewsArticle[] {
    const all: NewsArticle[] = [];
    for (const arr of ARTICLE_ARRAYS) {
        all.push(...arr);
    }
    all.push(...opinionColumns.map(opinionToArticle));
    all.push(...videoList.map(videoToArticle));
    return all;
}

export function findArticleById(id: string): NewsArticle | undefined {
    return getAllArticles().find(a => a.id === id);
}
