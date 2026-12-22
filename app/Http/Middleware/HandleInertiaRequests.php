<?php

namespace App\Http\Middleware;

use App\Models\Ad;
use App\Models\Category;
use App\Models\SiteSetting;
use Illuminate\Foundation\Inspiring;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        [$message, $author] = str(Inspiring::quotes()->random())->explode('-');

        return array_merge(parent::share($request), [
            ...parent::share($request),
            'name' => config('app.name'),
            'quote' => ['message' => trim($message), 'author' => trim($author)],
            'auth' => [
                'user' => $request->user(),
                'roles' => fn () => $request->user()?->getRoleNames() ?? [],
                // '*' = Super Admin (everything); otherwise the list of permission names.
                'can' => fn () => ! $request->user() ? [] : ($request->user()->isSuperAdmin()
                    ? ['*'] : $request->user()->getAllPermissions()->pluck('name')->values()),
            ],
            'pendingCommentsCount' => fn () => $request->user()?->can('comments.view') && $request->is('backend', 'backend/*')
                ? \App\Models\Comment::where('status', 'pending')->count()
                : 0,
            'site' => fn () => SiteSetting::forFrontend(),
            // Ticker headlines for every public page: breaking news, else the newest articles.
            'breaking' => fn () => $request->is('backend', 'backend/*') ? [] : (function () {
                $q = \App\Models\Article::published()->latest('published_at')->limit(10)->get(['slug', 'title', 'is_breaking']);

                return ($q->where('is_breaking', true)->isNotEmpty() ? $q->where('is_breaking', true) : $q)
                    ->map(fn ($a) => ['id' => $a->slug, 'title' => $a->title])->values();
            })(),
            'footerPages' => fn () => $request->is('backend', 'backend/*') ? [] : \App\Models\Page::footerLinks(),
            'flash' => fn () => [
                'success' => $request->session()->get('success'),
                'error' => $request->session()->get('error'),
            ],
            'ads' => fn () => $request->is('backend', 'backend/*') ? [] : Ad::live()
                ->orderBy('sort_order')->orderBy('id')->get()
                ->groupBy('placement')
                ->map(fn ($g) => $g->map->toPublicArray()->values()),
            'categories' => Category::where('is_active', true)
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get(['name', 'label', 'label_bn', 'sort_order'])
                ->map(fn (Category $c) => [
                    'id' => $c->name,
                    'name' => $c->label_bn ?: $c->label,
                    'en' => $c->label,
                ])
                ->values(),
        ]);
    }
}
