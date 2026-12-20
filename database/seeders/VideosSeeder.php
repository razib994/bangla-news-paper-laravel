<?php

namespace Database\Seeders;

use App\Models\Video;
use Illuminate\Database\Seeder;

/**
 * Demo YouTube videos and Shorts so the homepage ভিডিও গ্যালারি / শর্টস sections have content.
 *
 * Safe to re-run: rows are matched on (type, youtube_id) and never deleted.
 * Every demo title starts with "[ডেমো]" — replace them from /backend/videos and /backend/shorts
 * with your real YouTube links, then delete the demo rows.
 *
 * Run only this seeder (db:seed without --class also re-runs ArticlesSeeder, which wipes articles):
 *   php artisan db:seed --class=VideosSeeder
 */
class VideosSeeder extends Seeder
{
    /** [youtube_id, title, category, duration] */
    private const VIDEOS = [
        ['dQw4w9WgXcQ', '[ডেমো] বিশেষ প্রতিবেদন: দিনের সেরা খবর', 'বিশেষ প্রতিবেদন', '৩:৩৩'],
        ['9bZkp7q19f0', '[ডেমো] টকশো: রাজনীতির আজকের আলোচনা', 'টকশো', '৪:১২'],
        ['jNQXAC9IVRw', '[ডেমো] ঢাকার ট্রাফিক পরিস্থিতি সরেজমিনে', 'জাতীয়', '০:১৯'],
        ['kJQP7kiw5Fk', '[ডেমো] ক্রীড়াজগৎ: সপ্তাহের সেরা মুহূর্ত', 'খেলাধুলা', '৪:৪২'],
        ['M7lc1UVf-VE', '[ডেমো] প্রযুক্তি: নতুন যা এলো বাজারে', 'তথ্যপ্রযুক্তি', '১:২০'],
        ['YE7VzlLtp-4', '[ডেমো] বিনোদন: নতুন সিনেমার ঝলক', 'বিনোদন', '১০:১৩'],
    ];

    private const SHORTS = [
        ['dQw4w9WgXcQ', '[ডেমো] ৩০ সেকেন্ডে আজকের প্রধান শিরোনাম', 'শিরোনাম', '০:৩০'],
        ['jNQXAC9IVRw', '[ডেমো] মাঠ থেকে সরাসরি: ভাইরাল মুহূর্ত', 'খেলাধুলা', '০:১৯'],
        ['9bZkp7q19f0', '[ডেমো] বাজারদর: আজ কেমন চলছে', 'অর্থনীতি', '০:৪৫'],
        ['M7lc1UVf-VE', '[ডেমো] আবহাওয়ার পূর্বাভাস এক নজরে', 'আবহাওয়া', '০:২৫'],
        ['kJQP7kiw5Fk', '[ডেমো] বিনোদন: তারকাদের নতুন খবর', 'বিনোদন', '০:৫৮'],
        ['YE7VzlLtp-4', '[ডেমো] শিক্ষা: পরীক্ষার নতুন সময়সূচি', 'শিক্ষা', '০:৪০'],
    ];

    public function run(): void
    {
        $this->seed('video', self::VIDEOS);
        $this->seed('short', self::SHORTS);
    }

    private function seed(string $type, array $rows): void
    {
        foreach ($rows as $i => [$id, $title, $category, $duration]) {
            Video::updateOrCreate(
                ['type' => $type, 'youtube_id' => $id],
                [
                    'title' => $title,
                    'youtube_url' => $type === 'short' ? "https://www.youtube.com/shorts/{$id}" : "https://www.youtube.com/watch?v={$id}",
                    'category' => $category,
                    'duration' => $duration,
                    'is_featured' => $i === 0,
                    'is_active' => true,
                    'published_at' => now()->subHours($i * 5 + 1),
                ]
            );
        }
    }
}
