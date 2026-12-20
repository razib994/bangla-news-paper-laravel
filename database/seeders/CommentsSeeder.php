<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\Comment;
use Illuminate\Database\Seeder;

/** A few demo comments (approved, a reply, pending, spam) on the first articles so moderation has something to show. Re-runnable. */
class CommentsSeeder extends Seeder
{
    public function run(): void
    {
        $articles = Article::orderBy('id')->limit(3)->get();
        if ($articles->isEmpty()) {
            return;
        }

        [$a, $b, $c] = [$articles[0], $articles[1] ?? $articles[0], $articles[2] ?? $articles[0]];

        $top = $this->make($a, null, 'রহিম উদ্দিন', 'খুবই গুরুত্বপূর্ণ প্রতিবেদন। ধন্যবাদ জানাই।', 'approved');
        $this->make($a, $top->id, 'সম্পাদক', 'আপনার মতামতের জন্য ধন্যবাদ।', 'approved');
        $this->make($b, null, 'ফাতেমা খাতুন', 'আরও বিস্তারিত তথ্য পেলে ভালো হতো।', 'approved');
        $this->make($c, null, 'করিম হোসেন', 'এই বিষয়ে আমি একমত নই, তবে লেখাটি পড়ে ভালো লাগলো।', 'pending');
        $this->make($c, null, 'স্প্যাম বট', 'Click here to win money!!!', 'spam');
    }

    private function make(Article $article, ?int $parentId, string $name, string $body, string $status): Comment
    {
        return Comment::firstOrCreate(
            ['article_id' => $article->id, 'name' => $name, 'body' => $body],
            ['parent_id' => $parentId, 'status' => $status, 'email' => null, 'ip' => '127.0.0.1']
        );
    }
}
