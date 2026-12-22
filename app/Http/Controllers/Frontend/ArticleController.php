<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ArticleController extends Controller
{
    /**
     * JSON API: list articles with optional filters.
     */
    public function index(Request $request)
    {
        $articles = Article::published()
            ->when($request->filled('category'), fn ($q) => $q->where('category', $request->category))
            ->when($request->boolean('lead'), fn ($q) => $q->where('is_lead', true))
            ->when($request->boolean('breaking'), fn ($q) => $q->where('is_breaking', true))
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->paginate(min((int) $request->input('per_page', 20), 100));

        return response()->json([
            'data' => collect($articles->items())->map->toNewsArray(),
            'meta' => [
                'current_page' => $articles->currentPage(),
                'last_page' => $articles->lastPage(),
                'per_page' => $articles->perPage(),
                'total' => $articles->total(),
            ],
        ]);
    }

    /**
     * Article details page (Inertia).
     */
    public function show(string $slug)
    {
        $article = Article::published()->where('slug', $slug)->withCount(['comments as approved_comments_count' => fn ($q) => $q->where('status', 'approved')])->with('tags')->first();

        if ($article && ! request()->session()->has("viewed.{$article->id}")) {
            $article->increment('views');
            $article->views++;
            request()->session()->put("viewed.{$article->id}", true);
        }

        $relatedArticles = $article
            ? Article::published()->where('id', '!=', $article->id)
                ->where('category', $article->category)
                ->orderByDesc('published_at')
                ->orderByDesc('id')
                ->limit(3)
                ->get()
                ->map->toListArray()
            : collect();

        return Inertia::render('frontend/article-details', [
            'article' => $article?->toNewsArray(),
            'relatedArticles' => $relatedArticles,
            'comments' => $article
                ? $article->comments()->where('status', 'approved')->whereNull('parent_id')
                    ->with('replies')->latest()->limit(100)->get()->map->toPublicArray()->values()
                : [],
        ]);
    }
}
