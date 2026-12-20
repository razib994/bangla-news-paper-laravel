<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Models\Comment;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class CommentController extends Controller
{
    public function index(Request $request): Response
    {
        $status = $request->input('status', 'pending');

        $comments = Comment::with('article:id,title,slug')
            ->when($status !== 'all', fn ($q) => $q->where('status', $status))
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('backend/comments/index', [
            'comments' => $comments,
            'status' => $status,
            'counts' => [
                'pending' => Comment::where('status', 'pending')->count(),
                'approved' => Comment::where('status', 'approved')->count(),
                'spam' => Comment::where('status', 'spam')->count(),
            ],
        ]);
    }

    public function update(Request $request, Comment $comment)
    {
        $data = $request->validate(['status' => ['required', Rule::in(['pending', 'approved', 'spam'])]]);
        $comment->update($data);

        return back()->with('success', 'Comment updated.');
    }

    public function bulk(Request $request)
    {
        $data = $request->validate([
            'ids' => ['required', 'array'],
            'ids.*' => ['integer'],
            'action' => ['required', Rule::in(['approved', 'spam', 'delete'])],
        ]);

        Comment::whereIn('id', $data['ids'])->get()->each(
            fn (Comment $c) => $data['action'] === 'delete' ? $c->delete() : $c->update(['status' => $data['action']])
        );

        return back()->with('success', 'Done.');
    }

    public function destroy(Comment $comment)
    {
        $comment->delete();

        return back()->with('success', 'Comment deleted.');
    }
}
