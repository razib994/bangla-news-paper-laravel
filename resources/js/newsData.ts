import { NewsArticle, VideoItem, ShortReel, OpinionColumn, JobItem } from './types/news';

import heroDhakaTerminal from './../../public/assets/images/hero_dhaka_terminal_1790243803669.jpg';
import stormWeather from './../../public/assets/images/storm_weather_forecast_1790243845547.jpg';
import cricketCoach from './../../public/assets/images/cricket_coach_press_1790243860618.jpg';
import musicStage from './../../public/assets/images/bangla_music_stage_1790243881262.jpg';
import videoAiTech from './../../public/assets/images/video_ai_tech_thumb_1790243903986.jpg';
import quranRain from './../../public/assets/images/quran_rain_garden_1790243916233.jpg';

export const leadArticles: NewsArticle[] = [
  {
    id: 'lead-1',
    kicker: 'তৃতীয় টার্মিনাল',
    title: 'চালুর আগে ইমিগ্রেশন আধুনিকায়নে ব্যয় আরও ৫০ কোটি টাকা',
    excerpt: 'সরকারের পরিকল্পনা অনুযায়ী চলতি বছরের ১৫ ডিসেম্বরের চালু হতে যাচ্ছে ঢাকার শাহজালাল আন্তর্জাতিক বিমানবন্দরের তৃতীয় টার্মিনাল। এর আগেই ব্যয়বহুল পাসপোর্ট স্ক্যানার ও স্বয়ংক্রিয় ই-গেট স্থাপনে নতুন বরাদ্দ অনুমোদন দেওয়া হয়েছে...',
    content: [
      'সরকারের পরিকল্পনা অনুযায়ী চলতি বছরের ১৫ ডিসেম্বরের চালু হতে যাচ্ছে ঢাকার হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দরের তৃতীয় টার্মিনাল।',
      'উদ্বোধনের আগেই যাত্রীদের নির্বিঘ্ন সেবা নিশ্চিত করতে আন্তর্জাতিক মানদণ্ডের স্বয়ংক্রিয় ই-গেট, বায়োমেট্রিক ইমিগ্রেশন ও আর্টিফিশিয়াল ইন্টেলিজেন্স সমৃদ্ধ সুরক্ষা স্ক্যানার যুক্ত করার জন্য নতুন করে প্রায় ৫০ কোটি টাকার উন্নয়ন প্রস্তাব অনুমোদন দিয়েছে বেসামরিক বিমান চলাচল কর্তৃপক্ষ (বেবিচক)।',
      'সংশ্লিষ্ট কর্মকর্তারা জানিয়েছেন, এই আধুনিকায়নের মাধ্যমে প্রতিদিন ১ লাখেরও বেশি আন্তর্জাতিক যাত্রী কোনো প্রকার জটলা ছাড়াই মাত্র ৪৫ সেকেন্ডের মধ্যে ইমিগ্রেশন সম্পন্ন করতে পারবেন।'
    ],
    category: 'national',
    categoryName: 'জাতীয়',
    imageUrl: heroDhakaTerminal,
    publishedAt: '৩৬ মিনিট আগে',
    author: 'বিমানবন্দর প্রতিবেদক',
    readTime: '৩ মিনিট',
    isLead: true,
    views: 14200
  },
  {
    id: 'hero-card-1',
    title: 'শাহজালাল বিমানবন্দর - তৃতীয় টার্মিনাল: আধুনিক যাত্রী সেবা ও সাইবার সুরক্ষা',
    excerpt: 'যাত্রীসেবা বিশ্বমানে উন্নীত করার প্রস্তুতি চূড়ান্ত পর্যায়ে। বসছে অত্যাধুনিক স্বয়ংক্রিয় লাগেজ বেল্ট ও স্বয়ংক্রিয় ফেস রিকগনিশন গেট।',
    category: 'special',
    categoryName: 'বিশেষ প্রতিবেদন',
    imageUrl: heroDhakaTerminal,
    publishedAt: '৩ ঘণ্টা আগে',
    author: 'নিজস্ব প্রতিবেদক',
    readTime: '২ মিনিট'
  },
  {
    id: 'hero-card-2',
    kicker: 'গাড়িপাচার চক্রের নিমক',
    title: '৯ লাখ টাকায় মীমাংসার দাবি, সেই কিশোরের সন্দেহজনক মৃত্যু',
    excerpt: 'গাড়ি চুরির পর পাচারের সময় হাতেনাতে ধরা পড়া কিশোরের রহস্যজনক মৃত্যুতে চাঞ্চল্য। সমঝোতার চেষ্টার অভিযোগ স্বজনদের।',
    category: 'law',
    categoryName: 'আইন-আদালত',
    publishedAt: '২৩ মিনিট আগে',
    author: 'ক্রাইম রিপোর্টার',
    readTime: '৩ মিনিট'
  },
  {
    id: 'hero-sub-1',
    kicker: 'বাংলাদেশ হাইকমান্ড',
    title: 'সাবেক শীর্ষ কর্মকর্তার বিরুদ্ধে তদন্তে নামছে বিশেষ কমিশন',
    category: 'national',
    categoryName: 'জাতীয়',
    publishedAt: '১ ঘণ্টা আগে',
    author: 'বিশেষ প্রতিবেদক'
  },
  {
    id: 'hero-sub-2',
    kicker: 'রাজনৈতিক অঙ্গন',
    title: 'শায়েস্তা আলম জামায়াত অন্তর্ভুক্ত, বললেন জিয়ার দেওয়া মন্ত্রিত্বের কথা তুলেছেন',
    category: 'politics',
    categoryName: 'রাজনীতি',
    publishedAt: '১ ঘণ্টা আগে',
    author: 'রাজনৈতিক প্রতিবেদক'
  },
  {
    id: 'hero-sub-3',
    title: 'বেড়েছে ট্রাভেলস, তেলের দামের প্রভাব পড়তে যাচ্ছে মাছের বাজারে',
    category: 'economy',
    categoryName: 'অর্থনীতি',
    publishedAt: '৩৪ মিনিট আগে',
    author: 'বাণিজ্য প্রতিবেদক'
  },
  {
    id: 'hero-sub-4',
    title: 'জাগো লাইভ: দেশের সামগ্রিক রাজনৈতিক পরিস্থিতি ও বিশেষ বুলেটিন',
    category: 'video',
    categoryName: 'লাইভ',
    publishedAt: 'সরাসরি সম্প্রচার',
    isLive: true
  },
  {
    id: 'hero-sub-5',
    title: 'কাজী ফার্মসের হাতে বগুড়ার ডিমের নাটী',
    category: 'economy',
    categoryName: 'অর্থনীতি',
    publishedAt: '৩ ঘণ্টা আগে',
    author: 'বগুড়া প্রতিনিধি'
  },
  {
    id: 'hero-sub-6',
    title: 'ভেড়া প্রাকৃতিক লবণ দিয়ে তৈরি হচ্ছে বিষাক্ত স্বাস্থ্য সামগ্রী, কারখানা সিলগালা',
    category: 'health',
    categoryName: 'স্বাস্থ্য',
    publishedAt: '২ ঘণ্টা আগে',
    author: 'বিশেষ প্রতিনিধি'
  }
];

export const heroBottomStrip: NewsArticle[] = [
  {
    id: 'strip-1',
    title: 'পল্টন মোড়ে থেকে নয় সাউথ রোড পর্যন্ত মূল সড়ক সংস্কারের ঘোষণা ডিএসসিআর',
    category: 'national',
    categoryName: 'জাতীয়',
    publishedAt: '১ ঘণ্টা আগে'
  },
  {
    id: 'strip-2',
    title: 'মঞ্চে হাসপাতালে সেপ্টেম্বরে ডেঙ্গুতে ১০ জনের মৃত্যুর শঙ্কা',
    category: 'health',
    categoryName: 'স্বাস্থ্য',
    publishedAt: '২ ঘণ্টা আগে'
  },
  {
    id: 'strip-3',
    title: 'ছুটি রই, রোহিঙ্গাদের আরও ১১ উদ্যোগের ভেতরে সহায়তায় বিলম্ব',
    category: 'international',
    categoryName: 'আন্তর্জাতিক',
    publishedAt: '৩ ঘণ্টা আগে'
  },
  {
    id: 'strip-4',
    title: 'চুয়েটে ক্লাস-পরীক্ষা বর্জন করে আটকে শাটডাউন কর্মসূচিতে শিক্ষার্থীরা',
    category: 'education',
    categoryName: 'শিক্ষা',
    publishedAt: '৪ ঘণ্টা আগে'
  }
];

export const rightSidebarTopStories: NewsArticle[] = [
  {
    id: 'rs-1',
    title: 'ঢাকায় এক কলেজে দুই অধ্যক্ষ, শিক্ষার্থীদের বিক্ষোভ',
    category: 'education',
    categoryName: 'শিক্ষা',
    publishedAt: '৪৫ মিনিট আগে'
  },
  {
    id: 'rs-2',
    title: '১০ কোটি টাকার সেতুতে নেই সংযোগ বাঁধ, ভোগান্তিতে এলাকাবাসী',
    category: 'country',
    categoryName: 'দেশজুড়ে',
    publishedAt: '১ ঘণ্টা আগে'
  },
  {
    id: 'rs-3',
    title: 'পশ্চিমবঙ্গে ভোটার তালিকায় বিভ্রাট, উদ্বেগ প্রকাশ মমতার',
    category: 'international',
    categoryName: 'আন্তর্জাতিক',
    publishedAt: '২ ঘণ্টা আগে'
  },
  {
    id: 'rs-4',
    title: 'শিক্ষাবর্ষ যেন ব্যাহত না হয়: নতুন কারিকুলাম নিয়ে শিক্ষামন্ত্রী',
    category: 'education',
    categoryName: 'শিক্ষা',
    publishedAt: '৩ ঘণ্টা আগে'
  }
];

export const forYouStories: NewsArticle[] = [
  {
    id: 'fy-1',
    title: 'ক্যান্টনমেন্ট থানায় নতুন ওসি, ডেসপ্যাচে পরিদর্শককে বদলি',
    excerpt: 'ঢাকা মেট্রোপলিটন পুলিশে (ডিএমপি) রদবদলের অংশ হিসেবে নতুন কর্মকর্তাদের পদায়ন করা হয়েছে। জনস্বার্থে এ আদেশ অবিলম্বে কার্যকর হবে।',
    category: 'national',
    categoryName: 'জাতীয়',
    publishedAt: '২০ মিনিট আগে',
    author: 'ক্রাইম রিপোর্টার'
  },
  {
    id: 'fy-2',
    title: "'নারী ক্রিকেট আর কোচিং করাব না' ক্ষোভ নিয়ে সরে দাঁড়াচ্ছেন ইমরান",
    excerpt: 'নারী জাতীয় ক্রিকেট দলের সাবেক প্রধান কোচ ইমরান ক্ষোভ প্রকাশ করে দায়িত্ব থেকে সরে দাঁড়ানোর ঘোষণা দিয়েছেন।',
    category: 'sports',
    categoryName: 'খেলাধুলা',
    imageUrl: cricketCoach,
    publishedAt: '১২ মিনিট আগে',
    author: 'ক্রীড়া প্রতিবেদক'
  },
  {
    id: 'fy-3',
    title: 'কিম কার্দাশিয়ান আক্রান্ত যে রোগে, কেন ছড়িয়ে তার পরিবার?',
    excerpt: 'হলিউড তারকা কিম কার্দাশিয়ানের দীর্ঘদিনের সোরিয়াসিস চর্মরোগ নিয়ে নতুন তথ্য প্রকাশ পেল পডকাস্ট সাক্ষাৎকারে।',
    category: 'lifestyle',
    categoryName: 'লাইফস্টাইল',
    publishedAt: '৫ ঘণ্টা আগে',
    author: 'বিনোদন ডেস্ক'
  }
];

export const latestBreakingList: NewsArticle[] = [
  {
    id: 'latest-1',
    title: '১০ বছরের কৌশলগত পার্টনারশিপ করলো গ্রামীণফোন ও বাংলাদেশ পুলিশ',
    publishedAt: '৩ মিনিট আগে',
    category: 'economy',
    categoryName: 'অর্থনীতি'
  },
  {
    id: 'latest-2',
    title: 'শেখ হাসিনার ৬ জনের বিরুদ্ধে অভিযোগ গঠনের শুনানী ২৭ সেপ্টেম্বর',
    publishedAt: '১০ মিনিট আগে',
    category: 'law',
    categoryName: 'আইন-আদালত'
  },
  {
    id: 'latest-3',
    title: 'নিরাপদ দুর্গে হচ্ছে, সমুদ্রে আরও ৩ নম্বর সতর্ক সংকেত',
    publishedAt: '১৫ মিনিট আগে',
    category: 'national',
    categoryName: 'জাতীয়'
  },
  {
    id: 'latest-4',
    title: 'চট্টগ্রামে পাহাড় ধসের শঙ্কা, ঝুঁকিপূর্ণ বসতি সরানোর নির্দেশ',
    publishedAt: '১৮ মিনিট আগে',
    category: 'country',
    categoryName: 'দেশজুড়ে'
  },
  {
    id: 'latest-5',
    title: 'রংপুরে নতুন কৃষি সমবায়ের মাধ্যমে আলু রফতানি চুক্তি সম্পন্ন',
    publishedAt: '২৫ মিনিট আগে',
    category: 'economy',
    categoryName: 'অর্থনীতি'
  }
];

export const deshJudeStories: NewsArticle[] = [
  {
    id: 'dj-1',
    title: 'নারায়ণগঞ্জে নিষিদ্ধ সিরামের বিক্রি, বিক্রেতাকে জরিমানা',
    excerpt: 'ভোক্তা অধিকার সংরক্ষণ অধিদপ্তরের অভিযানে নিষিদ্ধ ভারতীয় প্রসাধনী সিরাম বিক্রির দায়ে দুই প্রতিষ্ঠানকে জরিমানা।',
    category: 'country',
    categoryName: 'দেশজুড়ে',
    division: 'dhaka',
    district: 'নারায়ণগঞ্জ',
    upazila: 'সদর',
    publishedAt: '২০ মিনিট আগে'
  },
  {
    id: 'dj-2',
    title: 'বাসযাত্রীর ফাইলে মিললো ৫০ হাজার ইয়াবা',
    excerpt: 'চট্টগ্রাম থেকে গাজীপুরগামী যাত্রীবাহী বাসে তল্লাশি চালিয়ে দুই তরুণীকে আটক করে পুলিশ। তাদের সাথে থাকা অফিস ফাইলের ভেতর থেকে উদ্ধার করা হয় ৫০ হাজার পিস ইয়াবা।',
    category: 'country',
    categoryName: 'দেশজুড়ে',
    division: 'chittagong',
    district: 'চট্টগ্রাম',
    upazila: 'লোহাগাড়া',
    publishedAt: '১ ঘণ্টা আগে',
    isLead: true
  },
  {
    id: 'dj-3',
    title: 'ডাকাতির হামলার ঘটনায় আরও আটক ২',
    excerpt: 'সিলেটের ওসমানীনগরে স্বর্ণের দোকানে ডাকাতির ঘটনায় জড়িত থাকার অভিযোগে আরও দুইজনকে গ্রেফতার করেছে পুলিশ।',
    category: 'country',
    categoryName: 'দেশজুড়ে',
    division: 'sylhet',
    district: 'সিলেট',
    upazila: 'ওসমানীনগর',
    publishedAt: '২ ঘণ্টা আগে'
  },
  {
    id: 'dj-4',
    title: 'মিয়ানমারে পাচারকালে দুই ট্রলিতে ইয়াবাসহ সাত জন, আটক ২',
    excerpt: 'নাফ নদীর জলসীমানায় কোস্টগার্ডের বিশেষ অভিযানে ট্রলারভর্তি মাদকসহ চোরাকারবারিদের পাকড়াও করা হয়েছে।',
    category: 'country',
    categoryName: 'দেশজুড়ে',
    division: 'chittagong',
    district: 'কক্সবাজার',
    upazila: 'টেকনাফ',
    publishedAt: '১৮ মিনিট আগে'
  },
  {
    id: 'dj-5',
    title: 'দুমকিতে হামলার পর স্বপদে এসআই, জানেন না ডিআইজি-এসপি',
    excerpt: 'পটুয়াখালীর দুমকিতে সাংবাদিকের ওপর হামলার অভিযোগে প্রত্যাহার হওয়া উপ-পরিদর্শক আবার দায়িত্বে যোগ দেওয়ায় ক্ষোভ।',
    category: 'country',
    categoryName: 'দেশজুড়ে',
    division: 'barishal',
    district: 'পটুয়াখালী',
    upazila: 'দুমকি',
    publishedAt: '১৬ মিনিট আগে'
  }
];

export const shortsList: ShortReel[] = [
  {
    id: 'short-1',
    title: 'কমিশন্ডপ্রাপ্তদের পদোন্নতি ও নতুন নিয়োগ নির্দেশিকা',
    duration: '0:45',
    views: '১.২M',
    likes: '৪২K',
    thumbnailGradient: 'from-amber-900/80 to-slate-950',
    author: 'জাগো প্রতিরক্ষা'
  },
  {
    id: 'short-2',
    title: 'ফাইলের ভেতরে ধরা পড়ল ৫০ হাজার ইয়াবার চালান',
    duration: '0:58',
    views: '৮৬০K',
    likes: '৫১K',
    thumbnailGradient: 'from-red-950/90 to-black',
    author: 'ক্রাইম ওয়াচ'
  },
  {
    id: 'short-3',
    title: 'আবাসনের পদত্যাগের দাবিতে উত্তাল চুয়েট ক্যাম্পাস',
    duration: '0:34',
    views: '৪৫০K',
    likes: '১৯K',
    thumbnailGradient: 'from-blue-950/90 to-zinc-950',
    author: 'ক্যাম্পাস বার্তা'
  },
  {
    id: 'short-4',
    title: "জেল-গ্যাসের ঢালে অনুষ্ঠিত হলো শেকল দিয়ে সেতার উৎসব 'কারাগার'",
    duration: '1:12',
    views: '৬২০K',
    likes: '৩৩K',
    thumbnailGradient: 'from-emerald-950/90 to-black',
    author: 'সংস্কৃতি অঙ্গন'
  },
  {
    id: 'short-5',
    title: 'ক্ষতিকর রাসায়নিক জেলি মিশ্রিত চিংড়ি মাছ বিক্রি, অভিযানে ভোক্তা অধিকার',
    duration: '0:49',
    views: '৯৫০K',
    likes: '৭২K',
    thumbnailGradient: 'from-orange-950/90 to-black',
    author: 'বাজার অনুসন্ধান'
  },
  {
    id: 'short-6',
    title: 'খুলনায় সুপেয় পানির সংকট দ্রুত নিরসনের দাবিতে সমাবেশ',
    duration: '0:41',
    views: '৩১০K',
    likes: '১৪K',
    thumbnailGradient: 'from-cyan-950/90 to-slate-950',
    author: 'উপকূল কণ্ঠ'
  }
];

export const nationalCategoryStories: NewsArticle[] = [
  {
    id: 'nat-lead',
    title: 'দেশের ১১ অঞ্চলে ঝড়ো হাওয়াসহ বৃষ্টির আভাস',
    excerpt: 'মৌসুমি বায়ুর সক্রিয়তার কারণে দেশের উপকূলীয় ও মধ্যাঞ্চলের ১১টি জেলার ওপর দিয়ে ঘণ্টায় ৪৫ থেকে ৬০ কিলোমিটার বেগে অস্থায়ীভাবে দমকা অথবা ঝড়ো হাওয়া বয়ে যেতে পারে। নদীবন্দরগুলোকে ১ নম্বর সতর্ক সংকেত দেখাতে বলা হয়েছে।',
    category: 'national',
    categoryName: 'জাতীয়',
    imageUrl: stormWeather,
    publishedAt: '২ ঘণ্টা আগে',
    author: 'আবহাওয়া প্রতিবেদক',
    isLead: true
  },
  {
    id: 'nat-1',
    title: 'নিরাপদ দুর্গে হচ্ছে, সমুদ্রে আরও ৩ নম্বর সতর্ক সংকেত',
    category: 'national',
    categoryName: 'জাতীয়',
    publishedAt: '২৩ মিনিট আগে'
  },
  {
    id: 'nat-2',
    title: 'ক্যান্টনমেন্ট থানায় নতুন ওসি, ডেসপ্যাচে পরিদর্শককে বদলি',
    category: 'national',
    categoryName: 'জাতীয়',
    publishedAt: '২৫ মিনিট আগে'
  },
  {
    id: 'nat-3',
    title: 'জানুয়ারিতে স্থানীয় সরকার ভোট হতে পারে: ইসি আনোয়ারুল',
    category: 'national',
    categoryName: 'জাতীয়',
    publishedAt: '১ ঘণ্টা আগে'
  },
  {
    id: 'nat-4',
    kicker: 'তৃতীয় টার্মিনাল',
    title: 'চালুর আগে ইমিগ্রেশন আধুনিকায়নে ব্যয় আরও ৫০ কোটি টাকা',
    category: 'national',
    categoryName: 'জাতীয়',
    publishedAt: '৩৬ মিনিট আগে'
  }
];

export const healthCategoryStories: NewsArticle[] = [
  {
    id: 'health-1',
    title: 'ডেঙ্গুর প্রাথমিক লক্ষণ নিয়ে সতর্ক করলো বিশ্ব স্বাস্থ্য সংস্থা',
    category: 'health',
    categoryName: 'স্বাস্থ্য',
    publishedAt: '২ ঘণ্টা আগে'
  },
  {
    id: 'health-2',
    title: 'কমিউনিটি ক্লিনিকগুলোর সক্ষমতা বাড়ানো হচ্ছে',
    category: 'health',
    categoryName: 'স্বাস্থ্য',
    publishedAt: '৩ ঘণ্টা আগে'
  },
  {
    id: 'health-3',
    title: 'ডেঙ্গুতে আরও একজনের মৃত্যু, হাসপাতালে ভর্তি ১৬৮৮',
    category: 'health',
    categoryName: 'স্বাস্থ্য',
    publishedAt: '১২ ঘণ্টা আগে'
  },
  {
    id: 'health-4',
    title: 'সরকারি হাসপাতালে ১ বিক্রয় কেন্দ্রে নতুন ক্লিনিক নয়, প্লাস্টিকের বন্ধ',
    category: 'health',
    categoryName: 'স্বাস্থ্য',
    publishedAt: '১ দিন আগে'
  }
];

export const economyCategoryStories: NewsArticle[] = [
  {
    id: 'econ-lead',
    title: '১০ বছরের কৌশলগত পার্টনারশিপ করলো গ্রামীণফোন ও বাংলাদেশ পুলিশ',
    excerpt: 'বাংলাদেশ পুলিশ বাহিনীর আধুনিক যোগাযোগ ব্যবস্থা ও সাইবার প্রযুক্তি সক্ষমতা বাড়াতে গ্রামীণফোনের সাথে দীর্ঘমেয়াদী অংশীদারিত্ব চুক্তি সই।',
    category: 'economy',
    categoryName: 'অর্থনীতি',
    publishedAt: '১০ মিনিট আগে',
    isLead: true
  },
  {
    id: 'econ-1',
    title: 'ঢাকায় ডলারের আন্তঃমুদ্রাবাজার এখনো শান্ত',
    category: 'economy',
    categoryName: 'অর্থনীতি',
    publishedAt: '৩১ মিনিট আগে'
  },
  {
    id: 'econ-2',
    kicker: 'বাংলাদেশ হাইটেকপার্ক',
    title: 'ম্যানেজমেন্টে বাজারে শুভ ভালো চলছে, প্রায় আমাদের গর্বের জায়গা',
    category: 'economy',
    categoryName: 'অর্থনীতি',
    publishedAt: '১ ঘণ্টা আগে'
  },
  {
    id: 'econ-3',
    title: 'সোনা-রুপার দামের গতি কত আজ?',
    category: 'economy',
    categoryName: 'অর্থনীতি',
    publishedAt: '২ ঘণ্টা আগে'
  },
  {
    id: 'econ-4',
    title: 'চার বছর এনবিআরের খেলাপি ঋণ বেড়েছে ৫৪১৬ কোটি টাকা',
    category: 'economy',
    categoryName: 'অর্থনীতি',
    publishedAt: '৪ ঘণ্টা আগে'
  }
];

export const jobsList: JobItem[] = [
  {
    id: 'job-1',
    company: 'ডাচ-বাংলা ব্যাংক লিমিটেড',
    title: 'হেড অব রিজিওনাল সিকিউরিটি অফিসার নিয়োগ',
    salary: 'মাসিক বেতন ৮০ হাজার টাকা',
    location: 'ঢাকা হেড অফিস',
    deadline: '৩০ সেপ্টেম্বর'
  },
  {
    id: 'job-2',
    company: 'সীমান্ত ব্যাংক লিমিটেড',
    title: 'ম্যানেজার পদে জরুরি নিয়োগ',
    salary: 'আলোচনা সাপেক্ষে',
    location: 'ঢাকা',
    deadline: '১৫ অক্টোবর'
  },
  {
    id: 'job-3',
    company: 'করপোরেট ক্যারিয়ার',
    title: 'ক্যারিয়ারে এগিয়ে থাকতে যে দক্ষতাগুলো জরুরি',
    salary: 'ফিচার গাইড',
    location: 'অনলাইন',
    deadline: 'চলমান'
  },
  {
    id: 'job-4',
    company: 'কর্ণফুলী গ্রুপ',
    title: 'কর্ণফুলী গ্রুপে নিয়োগ, ৪০ বছর বয়সেও আবেদনের সুযোগ',
    salary: '৫০,০০০ - ৬০,০০০',
    location: 'চট্টগ্রাম',
    deadline: '১২ অক্টোবর'
  }
];

export const internationalCategoryStories: NewsArticle[] = [
  {
    id: 'intl-lead',
    kicker: "'মি টু' আন্দোলন",
    title: 'যৌন অপরাধে হলিউড প্রযোজকের ১৬ বছরের কারাদণ্ড',
    excerpt: 'লন্ডন ও লস অ্যাঞ্জেলেসের যৌথ শুনানিতে সাবেক প্রভাবশালী হলিউড প্রযোজককে দোষী সাব্যস্ত করে ১৬ বছরের কারাদণ্ড দিল আদালত।',
    category: 'international',
    categoryName: 'আন্তর্জাতিক',
    publishedAt: '৪৪ মিনিট আগে',
    isLead: true
  },
  {
    id: 'intl-1',
    kicker: 'পশ্চিমবঙ্গ',
    title: 'ছাত্রনেতাদের সংঘাত, উত্তেজনাপ্রবণ এলাকায় নিরাপত্তা জোরদার',
    category: 'international',
    categoryName: 'আন্তর্জাতিক',
    publishedAt: '১ ঘণ্টা আগে'
  },
  {
    id: 'intl-2',
    title: 'গণমাধ্যমের ওপর ট্রাম্পের নিষেধাজ্ঞা: আদালতের হস্তক্ষেপ',
    category: 'international',
    categoryName: 'আন্তর্জাতিক',
    publishedAt: '২ ঘণ্টা আগে'
  },
  {
    id: 'intl-3',
    kicker: 'যুক্তরাষ্ট্র',
    title: 'হুতি ড্রোন পর্যবেক্ষণ ড্রোনটিকে ভূপাতিত করার দাবি পেন্টাগনের',
    category: 'international',
    categoryName: 'আন্তর্জাতিক',
    publishedAt: '৩ ঘণ্টা আগে'
  },
  {
    id: 'intl-4',
    kicker: 'ভারত',
    title: 'যৌন হয়রানির আরও এক ভিডিও ভাইরাল, অভিযুক্তদের খুঁজছে পুলিশ',
    category: 'international',
    categoryName: 'আন্তর্জাতিক',
    publishedAt: '৪ ঘণ্টা আগে'
  }
];

export const diasporaStories: NewsArticle[] = [
  {
    id: 'dia-1',
    title: 'ছোট দুর্ঘটনাও বদলে দেয় জীবন, কিন্তু প্রবাসীদের লড়াই থামে না',
    category: 'international',
    categoryName: 'প্রবাসী',
    publishedAt: '১৪ মিনিট আগে'
  },
  {
    id: 'dia-2',
    kicker: 'বাসিলা-তেল আভিভ সমঝোতা',
    title: 'সাহায্য ও মাল্টিমিডিয়া কনটেন্টে বিনিময়ে সহযোগিতা জোরদার',
    category: 'international',
    categoryName: 'প্রবাসী',
    publishedAt: '২ ঘণ্টা আগে'
  },
  {
    id: 'dia-3',
    title: 'কায়রোর প্রাচীন শাখব বিশ্ববিদ্যালয়ে বাংলাদেশ শিক্ষার্থীদের উল্লাস',
    category: 'international',
    categoryName: 'প্রবাসী',
    publishedAt: '১৬ ঘণ্টা আগে'
  },
  {
    id: 'dia-4',
    title: "'সিঙ্গাপুর সায়েন্স রিলেস' অ্যাওয়ার্ডজয়ী সাকিব, চূড়ান্ত পর্বে রায়হান",
    category: 'international',
    categoryName: 'প্রবাসী',
    publishedAt: '১ দিন আগে'
  }
];

export const entertainmentStories: NewsArticle[] = [
  {
    id: 'ent-lead',
    title: "অধরা ভালোবাসার গল্প নিয়ে কোক স্টুডিও বাংলার নতুন গান 'মথুরা'",
    excerpt: 'ঐতিহ্যবাহী বাউল সুর ও আধুনিক অর্কেস্ট্রার সম্মিলনে নতুন সঙ্গীত প্রযোজনা মথুরা নিয়ে দর্শকদের মাঝে তুমুল সাড়া।',
    category: 'entertainment',
    categoryName: 'বিনোদন',
    imageUrl: musicStage,
    publishedAt: '৫১ মিনিট আগে',
    isLead: true
  },
  {
    id: 'ent-1',
    title: 'রিয়াত চৌধুরীর পাশে দাঁড়ালেন দেশের জনপ্রিয় সুরকার ও শিল্পীরা',
    category: 'entertainment',
    categoryName: 'বিনোদন',
    publishedAt: '১ ঘণ্টা আগে'
  },
  {
    id: 'ent-2',
    title: 'রজনীকান্তের প্রতি গভীর শ্রদ্ধা, বক্সঅফিস দ্বন্দ্বে নামবেন না ধানুষ',
    category: 'entertainment',
    categoryName: 'বিনোদন',
    publishedAt: '২ ঘণ্টা আগে'
  },
  {
    id: 'ent-3',
    title: "'বোকা আমি নাকি বোকা এ মন', সামাজিক মাধ্যমে কেন লিখলেন ববি মির্জা?",
    category: 'entertainment',
    categoryName: 'বিনোদন',
    publishedAt: '৩ ঘণ্টা আগে'
  },
  {
    id: 'ent-4',
    title: 'হাবিব ওয়াহিদের সুরের মূর্ছনায় মাতল ঢাকার বিশেষ কনসার্ট',
    category: 'entertainment',
    categoryName: 'বিনোদন',
    publishedAt: '১০ ঘণ্টা আগে'
  }
];

export const lifestyleStories: NewsArticle[] = [
  {
    id: 'life-1',
    title: 'ত্বকের উজ্জ্বলতা বাড়াতে যেসকল সহজ ঘরোয়া উপাদান ব্যবহার করবেন',
    category: 'lifestyle',
    categoryName: 'লাইফস্টাইল',
    publishedAt: '৩ ঘণ্টা আগে'
  },
  {
    id: 'life-2',
    title: 'দুপুরের ভারী খাবারের পর আলস্য ও ক্লান্তি দূর করতে বিশেষজ্ঞদের পরামর্শ',
    category: 'lifestyle',
    categoryName: 'লাইফস্টাইল',
    publishedAt: '৪ ঘণ্টা আগে'
  },
  {
    id: 'life-3',
    title: 'চা পানের পরপরই ওষুধ সেবন করলে শরীরে কী ক্ষতি হতে পারে?',
    category: 'lifestyle',
    categoryName: 'লাইফস্টাইল',
    publishedAt: '১০ ঘণ্টা আগে'
  },
  {
    id: 'life-4',
    title: 'রক্তে গ্লুকোজের মাত্রা স্বাভাবিক রাখতে যে ৫টি খাবার এড়িয়ে চলা জরুরি',
    category: 'lifestyle',
    categoryName: 'লাইফস্টাইল',
    publishedAt: '১২ ঘণ্টা আগে'
  }
];

export const sportsStories: NewsArticle[] = [
  {
    id: 'sport-lead',
    title: "'নারী ক্রিকেট আর কোচিং করাব না' ক্ষোভ নিয়ে সরে দাঁড়াচ্ছেন ইমরান",
    excerpt: 'নারী জাতীয় ক্রিকেট দলের ব্যবস্থাপনা ও সুযোগ-সুবিধা নিয়ে অসন্তোষ প্রকাশ করে বিদায় নিলেন জাতীয় কোচ ইমরান।',
    category: 'sports',
    categoryName: 'খেলাধুলা',
    imageUrl: cricketCoach,
    publishedAt: '১২ মিনিট আগে',
    isLead: true
  },
  {
    id: 'sport-1',
    title: "'শরিফুলের মতো চার উইকেট পেলে যে কোনো দল জিতবে' রাজকোটের প্রশংসায় স্টিভ ওয়াম",
    category: 'sports',
    categoryName: 'খেলাধুলা',
    publishedAt: '২০ মিনিট আগে'
  },
  {
    id: 'sport-2',
    title: 'নারী ক্রিকেটে প্রথম ব্যর্থতা, খেলোয়াড়দের ফিটনেসের দিকে নজর দিচ্ছে বিসিবি',
    category: 'sports',
    categoryName: 'খেলাধুলা',
    publishedAt: '৪১ মিনিট আগে'
  },
  {
    id: 'sport-3',
    title: 'ম্যাচ ফি বাড়ছে, ১৫ অক্টোবর থেকে শুরু হচ্ছে জাতীয় নারী ক্রিকেট লিগ',
    category: 'sports',
    categoryName: 'খেলাধুলা',
    publishedAt: '১ ঘণ্টা আগে'
  },
  {
    id: 'sport-4',
    title: 'মুম্বাইয়ে টি-২০ ফ্র্যাঞ্চাইজির বিশেষ সংবর্ধনায় বিসিবি সভাপতি ফারুক',
    category: 'sports',
    categoryName: 'খেলাধুলা',
    publishedAt: '১ দিন আগে'
  }
];

export const featureStories: NewsArticle[] = [
  {
    id: 'feat-1',
    title: "খাবারের বেলায় আমাদের 'মাছে ভাতে বাঙালি' কেন বলা হয়?",
    category: 'feature',
    categoryName: 'ফিচার',
    publishedAt: '৩ ঘণ্টা আগে'
  },
  {
    id: 'feat-2',
    title: 'আলু সেদ্ধর রান্নার পেছনে শত শত বছরের চমকপ্রদ ইতিহাস',
    category: 'feature',
    categoryName: 'ফিচার',
    publishedAt: '১৬ ঘণ্টা আগে'
  },
  {
    id: 'feat-3',
    title: "ইত্যাদির মায়া কেন কখনো শেষ হয় না: হানিফ সংকেতের সাক্ষাৎকার",
    category: 'feature',
    categoryName: 'ফিচার',
    publishedAt: '১ দিন আগে'
  },
  {
    id: 'feat-4',
    title: 'সব বয়সের পাঠকদের জন্য নতুন প্রজন্মের প্রযুক্তি ও বইয়ের বন্ধন',
    category: 'feature',
    categoryName: 'ফিচার',
    publishedAt: '২ দিন আগে'
  }
];

export const specialReportStories: NewsArticle[] = [
  {
    id: 'spec-lead',
    kicker: 'তৃতীয় টার্মিনাল',
    title: 'চালুর আগে ইমিগ্রেশন আধুনিকায়নে ব্যয় আরও ৫০ কোটি টাকা',
    excerpt: 'যাত্রীসেবা বিশ্বমানের করতে অত্যাধুনিক প্রযুক্তি যুক্ত হচ্ছে শাহজালাল বিমানবন্দরের তৃতীয় টার্মিনালে।',
    category: 'special',
    categoryName: 'বিশেষ প্রতিবেদন',
    imageUrl: heroDhakaTerminal,
    publishedAt: '৩৬ মিনিট আগে',
    isLead: true
  },
  {
    id: 'spec-1',
    title: 'বেড়েছে ট্রাভেলস, তেলের দামের প্রভাব পড়তে যাচ্ছে মাছের বাজারে',
    category: 'special',
    categoryName: 'বিশেষ প্রতিবেদন',
    publishedAt: '৪৬ মিনিট আগে'
  },
  {
    id: 'spec-2',
    title: 'কাজী ফার্মসের হাতে বগুড়ার ডিমের বাজার নিয়ন্ত্রণ',
    category: 'special',
    categoryName: 'বিশেষ প্রতিবেদন',
    publishedAt: '৩ ঘণ্টা আগে'
  },
  {
    id: 'spec-3',
    title: 'পোড়া মবিল কেমিক্যাল-না, নতুন মোড়কে রমরমা নকল লুব্রিকেন্ট ব্যবসা',
    category: 'special',
    categoryName: 'বিশেষ প্রতিবেদন',
    publishedAt: '৪ ঘণ্টা আগে'
  },
  {
    id: 'spec-4',
    title: "খাবারের বেলায় আমাদের 'মাছে ভাতে বাঙালি' ঐতিহ্যের শেকড় সন্ধানে",
    category: 'special',
    categoryName: 'বিশেষ প্রতিবেদন',
    publishedAt: '৫ ঘণ্টা আগে'
  }
];

export const lawStories: NewsArticle[] = [
  {
    id: 'law-lead',
    kicker: "'জঙ্গি নাটক' সাজিয়ে হত্যা",
    title: 'শেখ হাসিনাসহ ৬ জনের বিরুদ্ধে অভিযোগ গঠনের শুনানী ২৭ সেপ্টেম্বর',
    excerpt: 'সাবেক প্রধানমন্ত্রী শেখ হাসিনাসহ ৬ জনের বিরুদ্ধে মানবতাবিরোধী অভিযোগের মামলার শুনানি দিন ধার্য করেছে ট্রাইব্যুনাল।',
    category: 'law',
    categoryName: 'আইন-আদালত',
    publishedAt: '১২ মিনিট আগে'
  },
  {
    id: 'law-1',
    kicker: 'গাড়িপাচার চক্রের নিমক',
    title: '৯ লাখ টাকায় মীমাংসার দাবি, সেই কিশোরের সন্দেহজনক মৃত্যু',
    category: 'law',
    categoryName: 'আইন-আদালত',
    publishedAt: '২৩ মিনিট আগে'
  },
  {
    id: 'law-2',
    title: 'গাড়িপাচারের চক্র: চালকের আসনে থাকা কিশোর আদালতে যেভাবে জবানবন্দি দিল',
    category: 'law',
    categoryName: 'আইন-আদালত',
    publishedAt: '১ ঘণ্টা আগে'
  },
  {
    id: 'law-3',
    title: 'বীরত্বপূর্ণ পরীক্ষার সুপারিশপ্রাপ্ত ১০০ জনকে অ্যাটর্নি জেনারেলের ভর্ৎসনা',
    category: 'law',
    categoryName: 'আইন-আদালত',
    publishedAt: '২ ঘণ্টা আগে'
  }
];

export const opinionColumns: OpinionColumn[] = [
  {
    id: 'op-1',
    title: 'দৃষ্টিভঙ্গিই অভিযান: দৃশ্যমানতা বনাম স্থায়ী পরিবর্তন',
    quote: 'যেকোনো বিপ্লব বা রূপান্তরের প্রথম শর্ত হলো কাঠামোগত চেতনার মুক্তি। দৃশ্যমান স্লোগান দিয়ে সাময়িক আবেগ ছড়ানো যায়, কিন্তু স্থায়ী সংস্কার ছাড়া প্রাতিষ্ঠানিক ন্যায়বিচার প্রতিষ্ঠা সম্ভব নয়।',
    author: 'ড. হারুন রশিদ',
    designation: 'উপদেষ্টা এডিটর ও রাজনীতি বিশ্লেষক',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    publishedAt: '৩ ঘণ্টা আগে',
    readTime: '৪ মিনিট'
  },
  {
    id: 'op-2',
    title: 'বিপন্ন ব্যক্তিবাদ আর কিছু মানুষ: সমাজস্থানের আশ্চর্য পাঠ',
    quote: 'সমাজ যখন নির্দিষ্ট কোনো ছাঁচে সবাইকে বাঁধার চেষ্টা করে, তখন নিজস্ব মনন ও বিবেকের কণ্ঠস্বর ক্ষীণ হয়ে পড়ে। ব্যক্তিস্বাতন্ত্র্য রক্ষা করা ছাড়া গণতন্ত্র অর্থহীন।',
    author: 'জয় প্রকাশ সরকার',
    designation: 'সমাজবিজ্ঞানী ও প্রাবন্ধিক',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    publishedAt: '৪ ঘণ্টা আগে',
    readTime: '৫ মিনিট'
  }
];

export const videoList: VideoItem[] = [
  {
    id: 'vid-1',
    title: 'মানুষের জন্যই কি হুমকি হয়ে উঠছে এআই?',
    duration: '০৬:৪৫',
    thumbnailUrl: videoAiTech,
    publishedAt: '১ ঘণ্টা আগে',
    views: '১.৮M ভিউ',
    category: 'প্রযুক্তি বিশ্লেষণ'
  },
  {
    id: 'vid-2',
    title: '২ কেজির ইলিশ বিক্রি হলো ৭ হাজার টাকায়, চাঁদপুরে জেলের উল্লাস',
    duration: '০৩:২০',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534483509719-3feaee7c30da?w=600&auto=format&fit=crop&q=80',
    publishedAt: '২ ঘণ্টা আগে',
    views: '৯২০K ভিউ',
    category: 'নদী ও জীবিকা'
  },
  {
    id: 'vid-3',
    title: 'দেশ-পোশাক-জাতিমনস্ক আবহাওয়ার চেয়েও বেশি বিপজ্জনক রাজনৈতিক দ্বিধাদ্বন্দ্ব',
    duration: '০৮:১২',
    thumbnailUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80',
    publishedAt: '৪ ঘণ্টা আগে',
    views: '৪৫০K ভিউ',
    category: 'টকশো বিশ্লেষণ'
  },
  {
    id: 'vid-4',
    title: 'তারেক রহমানকে ভয়েস মেসেজ দিয়ে কী চেয়েছিলেন খোন্দকার আলম?',
    duration: '০৫:১৮',
    thumbnailUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=600&auto=format&fit=crop&q=80',
    publishedAt: '৬ ঘণ্টা আগে',
    views: '১.৪M ভিউ',
    category: 'বিশেষ অনুসন্ধান'
  }
];

export const literatureStories: NewsArticle[] = [
  {
    id: 'lit-1',
    title: 'শিক্ষাবিদ ও সাংবাদিক আবফার হোসেন মারা গেছেন',
    category: 'literature',
    categoryName: 'সাহিত্য',
    publishedAt: '৪ ঘণ্টা আগে'
  },
  {
    id: 'lit-2',
    title: 'নাতে-কামে বড্ড অমিল: সমকালীন ছোটগল্পের গতিপ্রকৃতি',
    category: 'literature',
    categoryName: 'সাহিত্য',
    publishedAt: '১২ ঘণ্টা আগে'
  },
  {
    id: 'lit-3',
    title: 'পক্ষীদ্বয়ের ডাক এবং বিজ্ঞানের ডাক: সুধীন্দ্রনাথের কাব্যতত্ত্ব',
    category: 'literature',
    categoryName: 'সাহিত্য',
    publishedAt: '১ দিন আগে'
  },
  {
    id: 'lit-4',
    title: "সাইদ আহমেদের 'কালবেলা' নাটকের পুনঃমূল্যায়ন",
    category: 'literature',
    categoryName: 'সাহিত্য',
    publishedAt: '২ দিন আগে'
  }
];

export const educationStories: NewsArticle[] = [
  {
    id: 'edu-1',
    title: 'ঢাকায় এক কলেজে দুই অধ্যক্ষ, শিক্ষার্থীদের প্রতিবাদ মিছিল',
    category: 'education',
    categoryName: 'শিক্ষা',
    publishedAt: '৪৫ মিনিট আগে'
  },
  {
    id: 'edu-2',
    kicker: 'জাতীয় বিশ্ববিদ্যালয়',
    title: 'কলেজের র্যাঙ্কিং প্রকাশ স্থগিত, বিবেচনা করা হবে বৈষম্য যোগ্যতা',
    category: 'education',
    categoryName: 'শিক্ষা',
    publishedAt: '১ ঘণ্টা আগে'
  },
  {
    id: 'edu-3',
    title: 'শিক্ষাব্যবস্থা ঢেলে পশ্চিমা দেশের মতো করতে চাই: শিক্ষামন্ত্রী',
    category: 'education',
    categoryName: 'শিক্ষা',
    publishedAt: '৩ ঘণ্টা আগে'
  },
  {
    id: 'edu-4',
    title: 'শিক্ষাবর্ষ যেন কোনোভাবেই ব্যাহত না হয়: নতুন নির্দেশনা',
    category: 'education',
    categoryName: 'শিক্ষা',
    publishedAt: '৪ ঘণ্টা আগে'
  }
];

export const techStories: NewsArticle[] = [
  {
    id: 'tech-1',
    title: 'চ্যাটজিপিটিতে যে ৫ ধরনের সংবেদনশীল কাজ কখনোই করবেন না',
    category: 'tech',
    categoryName: 'তথ্যপ্রযুক্তি',
    publishedAt: '১ ঘণ্টা আগে'
  },
  {
    id: 'tech-2',
    title: 'সেলফোন ও উইন্ডোজের সংযোগ সমস্যা দূর করার সহজ উপায়',
    category: 'tech',
    categoryName: 'তথ্যপ্রযুক্তি',
    publishedAt: '২ ঘণ্টা আগে'
  },
  {
    id: 'tech-3',
    title: "ভিপিএন ব্রাউজারে 'ডু-নট-ট্র্যাক' অপশন কেন চালু রাখবেন?",
    category: 'tech',
    categoryName: 'তথ্যপ্রযুক্তি',
    publishedAt: '৫ ঘণ্টা আগে'
  },
  {
    id: 'tech-4',
    title: 'গুগল ম্যাপসে লোকেশন হিস্ট্রি বন্ধ করবেন যেভাবে',
    category: 'tech',
    categoryName: 'তথ্যপ্রযুক্তি',
    publishedAt: '৭ ঘণ্টা আগে'
  }
];

export const religionStories: NewsArticle[] = [
  {
    id: 'rel-lead',
    title: 'বৃষ্টির উপমায় পবিত্র কোরআনের তিন পরম শিক্ষা',
    excerpt: 'আল্লাহ তাআলা পবিত্র কোরআনে আকাশ থেকে অবতীর্ণ বৃষ্টি ও শুষ্ক জমিনের জীবন পাওয়ার রূপকের মাধ্যমে মানবজাতিকে পুনরুজ্জীবন ও হিদায়াতের সুস্পষ্ট নিদর্শন দিয়েছেন।',
    category: 'religion',
    categoryName: 'ধর্ম',
    imageUrl: quranRain,
    publishedAt: '৪৬ মিনিট আগে',
    isLead: true
  },
  {
    id: 'rel-1',
    title: 'রোদ-বৃষ্টির সুরভিত ব্যবহার করে নামাজ পড়লে নামাজ হবে কি?',
    category: 'religion',
    categoryName: 'ধর্ম',
    publishedAt: '৩ ঘণ্টা আগে'
  },
  {
    id: 'rel-2',
    title: 'নামাজের সময়সূচি: আজকের ৫ ওয়াক্ত নামাজের সঠিক সময়',
    category: 'religion',
    categoryName: 'ধর্ম',
    publishedAt: '৪ ঘণ্টা আগে'
  },
  {
    id: 'rel-3',
    kicker: 'হাদিসের আলোকে',
    title: 'দানশীলতা ও অভাবীর পাশে দাঁড়ানোর বিশেষ ফজিলত',
    category: 'religion',
    categoryName: 'ধর্ম',
    publishedAt: '১০ ঘণ্টা আগে'
  }
];

export const humanityStories: NewsArticle[] = [
  {
    id: 'hum-1',
    kicker: 'জাগো নিউজ সংগ্রাম',
    title: 'অর্থাভাবে চিকিৎসা বন্ধ হওয়া স্বপ্নধূলীর বাবার জন্য সাহায্যের হাত',
    category: 'humanity',
    categoryName: 'জাগো মানবতা',
    publishedAt: '১ ঘণ্টা আগে'
  },
  {
    id: 'hum-2',
    title: 'রক্তের অভাবে চিকিৎসাবঞ্চিত নবজাতকের জন্য তাৎক্ষণিক রক্তদান',
    category: 'humanity',
    categoryName: 'জাগো মানবতা',
    publishedAt: '৬ ঘণ্টা আগে'
  },
  {
    id: 'hum-3',
    title: 'বন্যাদুর্গত এলাকার শিশুদের মাঝে শীতবস্ত্র ও খাদ্যসামগ্রী বিতরণ',
    category: 'humanity',
    categoryName: 'জাগো মানবতা',
    publishedAt: '১ দিন আগে'
  },
  {
    id: 'hum-4',
    title: 'প্রতিবন্ধী কিশোরের শিক্ষার স্বপ্ন পূরণ করল একদল প্রবাসী তরুণ',
    category: 'humanity',
    categoryName: 'জাগো মানবতা',
    publishedAt: '৩ দিন আগে'
  }
];

export const chittagongStories: NewsArticle[] = [
  {
    id: 'ctg-1',
    title: 'চট্টগ্রাম বন্দর দিয়ে পণ্য খালাসে রেকর্ড গতি, রাজস্ব আদায় বৃদ্ধি',
    category: 'chittagong',
    categoryName: 'চট্টগ্রাম',
    publishedAt: '২৫ মিনিট আগে'
  },
  {
    id: 'ctg-2',
    title: 'কর্ণফুলী টানেল ব্যবহারকারী যানবাহনের সংখ্যা ছাড়াল ১০ লাখ',
    category: 'chittagong',
    categoryName: 'চট্টগ্রাম',
    publishedAt: '২ ঘণ্টা আগে'
  },
  {
    id: 'ctg-3',
    title: 'পতেঙ্গা সৈকতে নিরাপত্তা জোরদার ও পর্যটকদের স্বস্তি',
    category: 'chittagong',
    categoryName: 'চট্টগ্রাম',
    publishedAt: '৪ ঘণ্টা আগে'
  }
];

export const breakingHeadlines = [
  'শাহজালাল আন্তর্জাতিক বিমানবন্দরের ৩য় টার্মিনাল ১৫ ডিসেম্বর চালুর ঘোষণা',
  '১০ বছরের কৌশলগত পার্টনারশিপ করলো গ্রামীণফোন ও বাংলাদেশ পুলিশ',
  'দেশের ১১ অঞ্চলে তীব্র ঝড়ো হাওয়াসহ ভারী বৃষ্টির সতর্কবার্তা',
  'সমুদ্রবন্দরসমূহে ৩ নম্বর স্থানীয় সতর্ক সংকেত বহাল',
  'ক্যান্টনমেন্ট থানায় নতুন ওসি পদায়ন, ডিএমপিতে প্রশাসনিক রদবদল'
];
