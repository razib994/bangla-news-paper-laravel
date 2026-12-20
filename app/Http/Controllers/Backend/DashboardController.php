<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Models\Ad;
use App\Models\Article;
use App\Models\Category;
use App\Models\Comment;
use App\Models\Video;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        $today = now()->toDateString();

        // Articles per day for the last 14 days (zero-filled).
        $from = now()->subDays(13)->toDateString();
        $perDay = Article::whereRaw('DATE(COALESCE(published_at, created_at)) >= ?', [$from])
            ->selectRaw('DATE(COALESCE(published_at, created_at)) as d, count(*) as c')
            ->groupBy('d')->pluck('c', 'd');
        $daily = collect(range(13, 0))->map(function ($i) use ($perDay) {
            $d = Carbon::today()->subDays($i)->toDateString();

            return ['date' => $d, 'count' => (int) ($perDay[$d] ?? 0)];
        })->values();

        $impressions = (int) Ad::sum('impressions');
        $clicks = (int) Ad::sum('clicks');

        return Inertia::render('backend/dashboard', [
            'stats' => [
                'articles' => [
                    'total' => Article::count(),
                    'published' => Article::where('status', 'published')->count(),
                    'draft' => Article::where('status', 'draft')->count(),
                    'today' => Article::onDate($today)->count(),
                    'views' => (int) Article::sum('views'),
                ],
                'comments' => [
                    'pending' => Comment::where('status', 'pending')->count(),
                    'approved' => Comment::where('status', 'approved')->count(),
                    'spam' => Comment::where('status', 'spam')->count(),
                    'today' => Comment::whereDate('created_at', $today)->count(),
                ],
                'ads' => [
                    'live' => Ad::live()->count(),
                    'total' => Ad::count(),
                    'impressions' => $impressions,
                    'clicks' => $clicks,
                    'ctr' => $impressions ? round($clicks / $impressions * 100, 2) : 0,
                ],
                'videos' => ['active' => Video::where('is_active', true)->count(), 'total' => Video::count()],
                'categories' => Category::where('is_active', true)->count(),
            ],
            'daily' => $daily,
            'byCategory' => Category::withCount('articles')->orderByDesc('articles_count')->limit(8)
                ->get(['name', 'label', 'label_bn'])
                ->map(fn ($c) => ['name' => $c->label_bn ?: $c->label, 'count' => $c->articles_count]),
            'topArticles' => Article::orderByDesc('views')->limit(5)->get(['id', 'title', 'views', 'comments_count']),
            'recentArticles' => Article::orderByDesc('id')->limit(5)->get(['id', 'title', 'status', 'category_name', 'created_at']),
            'pendingComments' => Comment::with('article:id,title')->where('status', 'pending')->latest()->limit(5)->get(),
            'topAds' => Ad::orderByDesc('clicks')->limit(5)->get(['id', 'title', 'placement', 'impressions', 'clicks']),
        ]);
    }
}
