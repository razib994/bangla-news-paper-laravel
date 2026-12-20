<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Models\Page;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('backend/pages/index', [
            'pages' => Page::orderBy('sort_order')->orderBy('id')->get(['id', 'slug', 'title', 'show_in_footer', 'is_active', 'sort_order', 'updated_at']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('backend/pages/create');
    }

    public function store(Request $request)
    {
        Page::create($this->validated($request));

        return redirect()->route('backend.pages.index')->with('success', 'Page created.');
    }

    public function edit(Page $page): Response
    {
        return Inertia::render('backend/pages/edit', ['page' => $page]);
    }

    public function update(Request $request, Page $page)
    {
        $page->update($this->validated($request, $page->id));

        return redirect()->route('backend.pages.index')->with('success', 'Page updated.');
    }

    public function destroy(Page $page)
    {
        $page->delete();

        return redirect()->route('backend.pages.index')->with('success', 'Page deleted.');
    }

    private function validated(Request $request, ?int $ignoreId = null): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:100', 'alpha_dash', Rule::unique('pages', 'slug')->ignore($ignoreId)],
            'body' => ['nullable', 'string', 'max:200000'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);
        $data['sort_order'] = $data['sort_order'] ?? 0;
        $data['show_in_footer'] = $request->boolean('show_in_footer');
        $data['is_active'] = $request->boolean('is_active');

        return $data;
    }
}
