<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Category;
use App\Models\Tag;
use Illuminate\Support\Arr;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ArticleController extends Controller
{
    private function divisions(): array
    {
        return \App\Support\Divisions::options();
    }

    private function categories()
    {
        return Category::where('is_active', true)->orderBy('sort_order')->get(['name', 'label', 'label_bn']);
    }

    /** Image inserted inside the article body from the rich-text editor. */
    public function uploadImage(Request $request)
    {
        $request->validate(['image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp,gif', 'max:4096']]);

        return response()->json(['url' => getPublicUrl($request->file('image')->store('articles/body', 'public'))]);
    }

    public function index(Request $request): Response
    {
        $articles = Article::query()
            ->when($request->filled('q'), fn ($q) => $q->where('title', 'like', '%'.$request->q.'%'))
            ->when($request->filled('category'), fn ($q) => $q->where('category', $request->category))
            ->orderByDesc('id')
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('backend/articles/index', [
            'articles' => $articles,
            'filters' => $request->only(['q', 'category']),
            'categories' => $this->categories(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('backend/articles/create', [
            'categories' => $this->categories(),
            'divisions' => $this->divisions(),
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->validateArticle($request);
        $data = $this->applyPublishRule($data);
        $data['slug'] = $this->uniqueSlug($this->slugFor($data['slug'] ?? null, $data['title']));

        $data['published_at'] = $data['published_at'] ?? now();

        $tags = Arr::pull($data, 'tags');
        $article = Article::create($data);
        $article->tags()->sync(Tag::idsFromString($tags));
        $this->enforceSingleTop($article);

        return redirect()->route('backend.articles.index')
            ->with('success', 'Article created successfully.');
    }

    public function edit(Article $article): Response
    {
        return Inertia::render('backend/articles/edit', [
            // Every column (the form needs all of them) plus tags; image paths resolved so previews load on any server setup.
            'article' => array_merge($article->load('tags')->toArray(), [
                'content' => $article->contentForDisplay(),
                'image_url' => getPublicUrl($article->image_url),
            ]),
            'categories' => $this->categories(),
            'divisions' => $this->divisions(),
        ]);
    }

    public function update(Request $request, Article $article)
    {
        $data = $this->validateArticle($request, $article->id);
        $data = $this->applyPublishRule($data, $article);

        if (empty($data['slug'])) {
            unset($data['slug']); // blank = keep the current URL
        } elseif ($data['slug'] !== $article->slug) {
            $data['slug'] = $this->uniqueSlug($data['slug'], $article->id);
        }

        $hasTags = array_key_exists('tags', $data);
        $tags = Arr::pull($data, 'tags');
        $article->update($data);
        if ($hasTags) {
            $article->tags()->sync(Tag::idsFromString($tags));
        }
        $this->enforceSingleTop($article);

        return redirect()->route('backend.articles.index')
            ->with('success', 'Article updated successfully.');
    }

    public function destroy(Article $article)
    {
        $article->delete();

        return redirect()->route('backend.articles.index')
            ->with('success', 'Article deleted.');
    }

    private function validateArticle(Request $request, ?int $ignoreId = null): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:500'],
            'slug' => ['nullable', 'string', 'max:255', 'alpha_dash', Rule::unique('articles', 'slug')->ignore($ignoreId)],
            'kicker' => ['nullable', 'string', 'max:255'],
            'excerpt' => ['nullable', 'string', 'max:2000'],
            'content' => ['nullable', 'string', 'max:100000'],
            'tags' => ['nullable', 'string', 'max:600'], // comma-separated names
            'category' => ['required', Rule::exists('categories', 'name')],
            'category_name' => ['required', 'string', 'max:255'],
            'division' => ['nullable', Rule::in(\App\Support\Divisions::keys())],
            'district' => ['nullable', 'string', 'max:100'],
            'upazila' => ['nullable', 'string', 'max:100'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp,gif', 'max:2048'],
            'image_url' => ['nullable', 'string', 'max:1000'],
            'video_url' => ['nullable', 'string', 'max:500', function ($attr, $value, $fail) {
                if ($value && ! \App\Models\Video::extractYoutubeId($value)) {
                    $fail('Not a valid YouTube link.');
                }
            }],
            'status' => ['required', Rule::in(['draft', 'published'])],
            'author' => ['nullable', 'string', 'max:255'],
            'read_time' => ['nullable', 'string', 'max:50'],
            'views' => ['nullable', 'integer', 'min:0'],
                        'is_lead' => ['boolean'],
            'is_top' => ['boolean'],
            'is_breaking' => ['boolean'],
            'is_live' => ['boolean'],
            'published_at' => ['nullable', 'date'],
        ]);

        // Uploaded image wins over a pasted URL (relative path so it works on any host)
        if ($request->hasFile('image')) {
            $data['image_url'] = '/storage/'.$request->file('image')->store('articles', 'public');
        }
        unset($data['image']);

        // Rich-text editor HTML -> sanitized blocks (JSON array)
        if (isset($data['content'])) {
            $data['content'] = \App\Support\ArticleHtml::blocks($data['content']);
        }

        // Same letter encoding as the district list (e.g. য় stored as য + ়), so filters match.
        foreach (['district', 'upazila'] as $k) {
            if (! empty($data[$k])) {
                $data[$k] = \Normalizer::normalize($data[$k], \Normalizer::FORM_C);
            }
        }

        // No division chosen? Work it out from the district (all 64 districts are known).
        if (empty($data['division'])) {
            $data['division'] = \App\Support\Divisions::forDistrict($data['district'] ?? null);
        }

        foreach (['is_lead', 'is_top', 'is_breaking', 'is_live'] as $flag) {
            $data[$flag] = $request->boolean($flag);
        }

        return $data;
    }

    /** Only one article can be the homepage's first story; a top story is always a lead too. */
    private function enforceSingleTop(Article $article): void
    {
        if ($article->is_top) {
            Article::where('id', '!=', $article->id)->where('is_top', true)->update(['is_top' => false]);
            if (! $article->is_lead) {
                $article->update(['is_lead' => true]);
            }
        }
    }

    /** Users without articles.publish can only save drafts (and cannot flip an existing article's status). */
    private function applyPublishRule(array $data, ?Article $article = null): array
    {
        if (! auth()->user()->can('articles.publish')) {
            $data['status'] = $article?->status ?? 'draft';
        }

        return $data;
    }

    /** Slug from the title; Bangla letters are kept (e.g. "ঢাকায়-বৃষ্টি"), so the URL reads like the headline. */
    private function slugFor(?string $given, string $title): string
    {
        $slug = $this->slugify($given ?: '') ?: $this->slugify($title);

        return $slug !== '' ? $slug : 'article-'.Str::lower(Str::random(8));
    }

    private function slugify(string $text): string
    {
        $text = mb_strtolower(trim($text));
        $text = preg_replace('/[^\p{L}\p{M}\p{N}]+/u', '-', $text);
        $text = trim($text, '-');
        // cap by words so we never cut a character in half
        while (mb_strlen($text) > 100 && str_contains($text, '-')) {
            $text = substr($text, 0, strrpos($text, '-'));
        }

        return mb_substr($text, 0, 100);
    }

    private function uniqueSlug(string $slug, ?int $ignoreId = null): string
    {
        $base = $slug;
        $i = 1;

        while (Article::where('slug', $slug)->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))->exists()) {
            $slug = $base.'-'.$i++;
        }

        return $slug;
    }
}
