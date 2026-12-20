<?php

namespace Database\Seeders;

use App\Models\Ad;
use Illuminate\Database\Seeder;

/**
 * One demo text ad per placement so every ad slot is visible while building the site.
 * Demo ads have no link and are titled "[ডেমো]"; edit or delete them in /backend/ads. Re-runnable.
 */
class AdsSeeder extends Seeder
{
    private const ADS = [
        'header' => ['#1e3a8a', 'আপনার বিজ্ঞাপন এখানে — হেডার ব্যানার', 'সব পাতার শীর্ষে প্রদর্শিত হয়', 'বিজ্ঞাপন দিন'],
        'home_top' => ['#7c2d12', 'প্রথম পাতার শীর্ষ ব্যানার', 'হোমপেজে সবচেয়ে বেশি দৃশ্যমান জায়গা', 'বিস্তারিত'],
        'home_middle' => ['#881337', 'হোমপেজ মাঝের ব্যানার', 'সংবাদ বিভাগের মাঝখানে প্রদর্শিত হয়', 'অফার দেখুন'],
        'home_bottom' => ['#14532d', 'হোমপেজ নিচের ব্যানার', 'পাঠকের স্ক্রলের শেষ ধাপে প্রদর্শিত হয়', 'আরও জানুন'],
        'sidebar_top' => ['#134e4a', 'সাইডবার বিজ্ঞাপন (উপরে)', 'হিরো সেকশনের পাশে', 'জানুন'],
        'sidebar_bottom' => ['#312e81', 'সাইডবার বিজ্ঞাপন (নিচে)', 'হিরো সেকশনের পাশে', 'জানুন'],
        'category' => ['#581c87', 'বিভাগ পাতার বিজ্ঞাপন', 'ক্যাটাগরি পাতায় প্রদর্শিত হয়', 'দেখুন'],
        'article' => ['#0f172a', 'সংবাদ পাতার বিজ্ঞাপন', 'সংবাদ পড়ার শেষে প্রদর্শিত হয়', 'দেখুন'],
        'sticky_bottom' => ['#1d4ed8', 'স্টিকি বটম বিজ্ঞাপন', 'স্ক্রিনের নিচে স্থির থাকে, বন্ধ করা যায়', 'বিস্তারিত'],
    ];

    public function run(): void
    {
        $order = 0;
        foreach (self::ADS as $placement => [$color, $headline, $description, $cta]) {
            Ad::firstOrCreate(
                ['placement' => $placement, 'title' => "[ডেমো] {$placement}"],
                [
                    'type' => 'text',
                    'headline' => $headline,
                    'description' => $description,
                    'cta_label' => $cta,
                    'bg_color' => $color,
                    'is_active' => true,
                    'sort_order' => $order++,
                ]
            );
        }
    }
}
