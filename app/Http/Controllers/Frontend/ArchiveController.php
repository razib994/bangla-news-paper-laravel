<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Support\Divisions;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ArchiveController extends Controller
{
    /** Calendar + search page: filter published news by date, keyword and category. */
    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'date' => ['nullable', 'date_format:Y-m-d'],
            'q' => ['nullable', 'string', 'max:100'],
            'category' => ['nullable', 'string', 'max:100'],
            'division' => ['nullable', 'in:'.implode(',', Divisions::keys())],
            'tag' => ['nullable', 'string', 'max:100'],
        ]);

        $articles = Article::published()
            ->when(! empty($filters['date']), fn ($q) => $q->onDate($filters['date']))
            ->when(! empty($filters['division']), fn ($q) => $q->where('division', $filters['division']))
            ->when(! empty($filters['tag']), fn ($q) => $q->whereHas('tags', fn ($t) => $t->where('slug', $filters['tag'])))
            ->when(! empty($filters['category']), fn ($q) => $q->where('category', $filters['category']))
            ->when(! empty($filters['q']), function ($q) use ($filters) {
                $term = '%'.str_replace(['%', '_'], ['\%', '\_'], $filters['q']).'%';
                $q->where(fn ($w) => $w->where('title', 'like', $term)
                    ->orWhere('excerpt', 'like', $term)
                    ->orWhere('kicker', 'like', $term));
            })
            ->orderByRaw('COALESCE(published_at, created_at) desc')
            ->orderByDesc('id')
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('frontend/archive', [
            'filters' => [
                'date' => $filters['date'] ?? null,
                'q' => $filters['q'] ?? '',
                'category' => $filters['category'] ?? '',
                'division' => $filters['division'] ?? '',
                'tag' => $filters['tag'] ?? '',
            ],
            'tagName' => ! empty($filters['tag']) ? \App\Models\Tag::where('slug', $filters['tag'])->value('name') : null,
            'divisionName' => Divisions::name($filters['division'] ?? null),
            'articles' => collect($articles->items())->map->toListArray()->values(),
            'pagination' => [
                'current_page' => $articles->currentPage(),
                'last_page' => $articles->lastPage(),
                'total' => $articles->total(),
            ],
        ]);
    }

    /** JSON: how many articles each day of a month has (for calendar markers). */
    public function dates(Request $request)
    {
        $data = $request->validate(['month' => ['required', 'date_format:Y-m']]);
        $start = Carbon::createFromFormat('Y-m-d', $data['month'].'-01')->startOfDay();
        $end = $start->copy()->endOfMonth();

        $counts = Article::published()
            ->whereRaw('DATE(COALESCE(published_at, created_at)) between ? and ?', [$start->toDateString(), $end->toDateString()])
            ->selectRaw('DATE(COALESCE(published_at, created_at)) as d, count(*) as c')
            ->groupBy('d')
            ->pluck('c', 'd');

        return response()->json(['month' => $data['month'], 'counts' => $counts]);
    }
}
