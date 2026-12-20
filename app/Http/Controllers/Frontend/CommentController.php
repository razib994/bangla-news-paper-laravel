<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Comment;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    public function store(Request $request, string $slug)
    {
        $article = Article::published()->where('slug', $slug)->firstOrFail();

        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'email' => ['nullable', 'email', 'max:255'],
            'body' => ['required', 'string', 'min:2', 'max:2000'],
            'parent_id' => ['nullable', 'integer'],
            'website' => ['prohibited'], // honeypot: real users leave it empty
        ]);

        // Replies must target an approved comment of the same article (one level deep).
        if (! empty($data['parent_id'])) {
            $parent = Comment::where('article_id', $article->id)->where('status', 'approved')
                ->whereKey($data['parent_id'])->first();
            $data['parent_id'] = $parent?->parent_id ?? $parent?->id;
        }

        Comment::create([
            ...collect($data)->except('website')->all(),
            'article_id' => $article->id,
            'status' => 'pending',
            'ip' => $request->ip(),
        ]);

        return back()->with('success', 'আপনার মন্তব্য জমা হয়েছে এবং অনুমোদনের অপেক্ষায় আছে।');
    }
}
