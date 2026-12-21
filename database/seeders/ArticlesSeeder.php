<?php

namespace Database\Seeders;

use App\Models\Article;
use Illuminate\Database\Seeder;

class ArticlesSeeder extends Seeder
{
    /**
     * Seed articles from the exported frontend dataset.
     */
    public function run(): void
    {
        $path = database_path('data/articles.json');

        if (! is_file($path)) {
            $this->command->warn("{$path} not found. Run `node scripts/export-articles.mjs` first.");

            return;
        }

        $articles = json_decode(file_get_contents($path), true);

        // Insert-only: never delete, and never overwrite articles that already exist (admin edits are kept).
        foreach ($articles as $i => $a) {
            Article::firstOrCreate(['slug' => $a['id']], [
                'title' => $a['title'],
                'kicker' => $a['kicker'] ?? null,
                'excerpt' => $a['excerpt'] ?? null,
                'content' => $a['content'] ?? null,
                'category' => $a['category'],
                'category_name' => $a['categoryName'],
                'division' => $a['division'] ?? null,
                'district' => $a['district'] ?? null,
                'upazila' => $a['upazila'] ?? null,
                'image_url' => $a['imageUrl'] ?? null,
                'author' => $a['author'] ?? null,
                'read_time' => $a['readTime'] ?? null,
                'views' => $a['views'] ?? 0,
                'comments_count' => $a['commentsCount'] ?? 0,
                'is_lead' => $a['isLead'] ?? false,
                'is_breaking' => $a['isBreaking'] ?? false,
                'is_live' => $a['isLive'] ?? false,
                'status' => 'published',
                // spread over the last ~3 weeks so the calendar/archive has several days of news
                'published_at' => now()->subHours($i * 5 + 1),
            ]);
        }

        // Older seeds left published_at empty; fill only the empty ones, spread the same way.
        Article::whereNull('published_at')->orderBy('id')->get()->each(
            fn (Article $a, int $i) => $a->forceFill(['published_at' => now()->subHours($i * 5 + 1)])->saveQuietly()
        );

        // Dummy images for articles without one; only empty ones are filled.
        $dummies = glob(public_path('assets/images/*.jpg'));
        Article::whereNull('image_url')->orWhere('image_url', '')->get()->each(
            fn (Article $a) => $a->forceFill(['image_url' => '/assets/images/'.basename($dummies[$a->id % count($dummies)])])->saveQuietly()
        );

        $this->command->info('Seeded '.count($articles).' articles.');
    }
}
