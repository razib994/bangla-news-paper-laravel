<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Models\Video;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/** Serves both /backend/videos and /backend/shorts; the route name decides which type. */
class VideoController extends Controller
{
    private function type(): string
    {
        return request()->routeIs('backend.shorts.*') ? 'short' : 'video';
    }

    private function base(): string
    {
        return $this->type() === 'short' ? 'shorts' : 'videos';
    }

    private function shared(): array
    {
        return ['base' => $this->base(), 'type' => $this->type()];
    }

    public function index(): Response
    {
        return Inertia::render('backend/videos/index', $this->shared() + [
            'videos' => Video::where('type', $this->type())->latest()->paginate(20),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('backend/videos/create', $this->shared());
    }

    public function store(Request $request)
    {
        Video::create($this->validated($request));

        return redirect()->route("backend.{$this->base()}.index")->with('success', ($this->type() === 'short' ? 'Short' : 'Video').' added.');
    }

    public function edit(Video $video): Response
    {
        abort_unless($video->type === $this->type(), 404);

        return Inertia::render('backend/videos/edit', $this->shared() + ['video' => $video]);
    }

    public function update(Request $request, Video $video)
    {
        abort_unless($video->type === $this->type(), 404);
        $video->update($this->validated($request));

        return redirect()->route("backend.{$this->base()}.index")->with('success', 'Saved.');
    }

    public function destroy(Video $video)
    {
        abort_unless($video->type === $this->type(), 404);
        $video->delete();

        return redirect()->route("backend.{$this->base()}.index")->with('success', 'Deleted.');
    }

    private function validated(Request $request): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'youtube_url' => ['required', 'string', 'max:500'],
            'category' => ['nullable', 'string', 'max:100'],
            'duration' => ['nullable', 'string', 'max:20'],
            'published_at' => ['nullable', 'date'],
            'is_featured' => ['boolean'],
            'is_active' => ['boolean'],
        ]);

        $id = Video::extractYoutubeId($data['youtube_url']);
        if (! $id) {
            abort(back()->withErrors(['youtube_url' => 'Not a valid YouTube link.'])->withInput());
        }

        return $data + ['youtube_id' => $id, 'type' => $this->type()];
    }
}
