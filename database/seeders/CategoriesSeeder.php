<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategoriesSeeder extends Seeder
{
    /**
     * Seed the site's news categories.
     */
    public function run(): void
    {
        $categories = [
            ['name' => 'latest', 'label' => 'Latest', 'label_bn' => 'সর্বশেষ', 'sort_order' => 1],
            ['name' => 'national', 'label' => 'National', 'label_bn' => 'জাতীয়', 'sort_order' => 2],
            ['name' => 'politics', 'label' => 'Politics', 'label_bn' => 'রাজনীতি', 'sort_order' => 3],
            ['name' => 'country', 'label' => 'Country', 'label_bn' => 'দেশ', 'sort_order' => 4],
            ['name' => 'economy', 'label' => 'Economy', 'label_bn' => 'অর্থনীতি', 'sort_order' => 5],
            ['name' => 'international', 'label' => 'International', 'label_bn' => 'আন্তর্জাতিক', 'sort_order' => 6],
            ['name' => 'sports', 'label' => 'Sports', 'label_bn' => 'খেলা', 'sort_order' => 7],
            ['name' => 'entertainment', 'label' => 'Entertainment', 'label_bn' => 'বিনোদন', 'sort_order' => 8],
            ['name' => 'jobs', 'label' => 'Jobs', 'label_bn' => 'চাকরি', 'sort_order' => 9],
            ['name' => 'video', 'label' => 'Video', 'label_bn' => 'ভিডিও', 'sort_order' => 10],
            ['name' => 'health', 'label' => 'Health', 'label_bn' => 'স্বাস্থ্য', 'sort_order' => 11],
            ['name' => 'lifestyle', 'label' => 'Lifestyle', 'label_bn' => 'লাইফস্টাইল', 'sort_order' => 12],
            ['name' => 'feature', 'label' => 'Feature', 'label_bn' => 'ফিচার', 'sort_order' => 13],
            ['name' => 'special', 'label' => 'Special Report', 'label_bn' => 'বিশেষ প্রতিবেদন', 'sort_order' => 14],
            ['name' => 'law', 'label' => 'Law & Court', 'label_bn' => 'আইন-আদালত', 'sort_order' => 15],
            ['name' => 'opinion', 'label' => 'Opinion', 'label_bn' => 'মতামত', 'sort_order' => 16],
            ['name' => 'tech', 'label' => 'Technology', 'label_bn' => 'প্রযুক্তি', 'sort_order' => 17],
            ['name' => 'education', 'label' => 'Education', 'label_bn' => 'শিক্ষা', 'sort_order' => 18],
            ['name' => 'literature', 'label' => 'Literature', 'label_bn' => 'সাহিত্য', 'sort_order' => 19],
            ['name' => 'religion', 'label' => 'Religion', 'label_bn' => 'ধর্ম', 'sort_order' => 20],
            ['name' => 'humanity', 'label' => 'Humanity', 'label_bn' => 'মানবতা', 'sort_order' => 21],
            ['name' => 'chittagong', 'label' => 'Chittagong', 'label_bn' => 'চট্টগ্রাম', 'sort_order' => 22],
        ];

        foreach ($categories as $i => $c) {
            Category::updateOrCreate(['name' => $c['name']], $c);
        }

        $this->command->info('Seeded '.count($categories).' categories.');
    }
}
