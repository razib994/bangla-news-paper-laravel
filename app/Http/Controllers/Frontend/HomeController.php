<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Video;
use App\Support\Divisions;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Homepage: feed every section from the articles table, grouped by category.
     */
    public function __invoke(): Response
    {
        $articles = Article::published()->orderBy('id')->get();

        $byCategory = $articles
            ->groupBy('category')
            ->map(fn ($group) => $group->take(15)->map->toListArray()->values())
            ->toArray();

        $latest = $articles->sortByDesc('id')->take(12)->map->toListArray()->values();

        // Hero needs at least 9 lead stories; pad with latest if needed.
        $lead = $articles->where('is_lead', true)
            ->sortBy([
                fn ($a, $b) => (int) $b->is_top <=> (int) $a->is_top, // pinned "first" story on top
                fn ($a, $b) => ($b->published_at ?? $b->created_at) <=> ($a->published_at ?? $a->created_at), // then newest
            ])
            ->map->toListArray()->values();
        foreach ($latest as $item) {
            if ($lead->count() >= 9) {
                break;
            }
            if (! $lead->contains('id', $item['id'])) {
                $lead->push($item);
            }
        }

        $breaking = $articles->where('is_breaking', true)->map->toListArray()->values();
        if ($breaking->isEmpty()) {
            $breaking = $latest->take(10)->values();
        }

        return Inertia::render('frontend/welcome', [
            'articlesByCategory' => $byCategory,
            'leadArticles' => $lead->take(9)->values(),
            'latestArticles' => $latest,
            'breakingArticles' => $breaking,
            'divisionStats' => $this->divisionStats(),
            'shorts' => Video::where('is_active', true)->where('type', 'short')->orderByDesc('is_featured')->orderByDesc('published_at')->orderByDesc('id')->limit(12)->get()->map->toPublicArray()->values(),
            'videos' => Video::where('is_active', true)->where('type', 'video')->orderByDesc('is_featured')->orderByDesc('published_at')->orderByDesc('id')->limit(8)->get()->map->toPublicArray()->values(),
            'allArticles' => $articles->map->toListArray()->values(),
        ]);
    }

    /** Per division: published article count + 3 latest headlines (for the hover map). */
    private function divisionStats(): array
    {
        $counts = Article::published()->whereIn('division', Divisions::keys())
            ->selectRaw('division, count(*) as c')->groupBy('division')->pluck('c', 'division');

        $latest = Article::published()->whereIn('division', Divisions::keys())
            ->orderByRaw('COALESCE(published_at, created_at) desc')->limit(60)
            ->get(['slug', 'title', 'division', 'published_at', 'created_at'])
            ->groupBy('division');

        return collect(Divisions::options())->map(fn ($d) => $d + [
            'count' => (int) ($counts[$d['key']] ?? 0),
            'latest' => ($latest[$d['key']] ?? collect())->take(3)->map(fn ($a) => [
                'id' => $a->slug,
                'title' => $a->title,
                'publishedAt' => \App\Support\BanglaTime::ago($a->published_at ?? $a->created_at),
            ])->values(),
        ])->values()->all();
    }
}

