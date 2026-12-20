<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Page;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function show(string $slug): Response
    {
        $page = Page::live()->where('slug', $slug)->firstOrFail();

        return Inertia::render('frontend/page', [
            'page' => ['slug' => $page->slug, 'title' => $page->title, 'body' => $page->body ?? '', 'updatedAt' => $page->updated_at?->toIso8601String()],
        ]);
    }
}
