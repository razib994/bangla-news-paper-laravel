<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('backend/categories/index', [
            'categories' => Category::withCount('articles')->orderBy('sort_order')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('backend/categories/create');
    }

    public function store(Request $request)
    {
        Category::create($this->validateCategory($request));

        return redirect()->route('backend.categories.index')
            ->with('success', 'Category created successfully.');
    }

    public function edit(Category $category): Response
    {
        return Inertia::render('backend/categories/edit', [
            'category' => $category,
        ]);
    }

    public function update(Request $request, Category $category)
    {
        $category->update($this->validateCategory($request, $category->id));

        return redirect()->route('backend.categories.index')
            ->with('success', 'Category updated successfully.');
    }

    public function destroy(Category $category)
    {
        if ($category->articles()->exists()) {
            return redirect()->route('backend.categories.index')
                ->with('error', 'Cannot delete: articles still use this category.');
        }

        $category->delete();

        return redirect()->route('backend.categories.index')
            ->with('success', 'Category deleted.');
    }

    private function validateCategory(Request $request, ?int $ignoreId = null): array
    {
        $data = $request->validate([
            'name' => [
                'required', 'string', 'max:100', 'alpha_dash',
                Rule::unique('categories', 'name')->ignore($ignoreId),
            ],
            'label' => ['required', 'string', 'max:255'],
            'label_bn' => ['nullable', 'string', 'max:255'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);

        $data['is_active'] = $request->boolean('is_active');
        $data['sort_order'] = $data['sort_order'] ?? 0;

        return $data;
    }
}
