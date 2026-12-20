<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    /**
     * Category archive page: all articles belonging to one category.
     * The pseudo-category "latest" shows the newest articles site-wide.
     */
    public function show(Request $request, string $name): Response
    {
        $category = Category::where('name', $name)->where('is_active', true)->firstOrFail();

        $articles = Article::published()
            ->when($name !== 'latest', fn ($q) => $q->where('category', $name))
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('frontend/category', [
            'category' => [
                'name' => $category->name,
                'label' => $category->label,
                'label_bn' => $category->displayName(),
            ],
            'articles' => collect($articles->items())->map->toListArray()->values(),
            'pagination' => [
                'current_page' => $articles->currentPage(),
                'last_page' => $articles->lastPage(),
                'total' => $articles->total(),
            ],
            'latestArticles' => Article::published()->orderByDesc('id')
                ->limit(8)
                ->get()
                ->map->toListArray()
                ->values(),
        ]);
    }
}
