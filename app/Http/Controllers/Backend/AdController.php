<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Models\Ad;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('backend/ads/index', [
            'ads' => Ad::orderBy('placement')->orderBy('sort_order')->get()->map(fn (Ad $a) => $a->toArray() + [
                'image_src' => $a->imageSrc(),
                'is_live' => Ad::live()->whereKey($a->id)->exists(),
            ]),
            'placements' => Ad::PLACEMENTS,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('backend/ads/create', ['placements' => Ad::PLACEMENTS]);
    }

    public function store(Request $request)
    {
        Ad::create($this->validated($request));

        return redirect()->route('backend.ads.index')->with('success', 'Ad created.');
    }

    public function edit(Ad $ad): Response
    {
        return Inertia::render('backend/ads/edit', [
            'ad' => $ad->toArray() + ['image_src' => $ad->imageSrc()],
            'placements' => Ad::PLACEMENTS,
        ]);
    }

    /** Multipart forms can't use PUT in browsers, so the form POSTs with _method=PUT. */
    public function update(Request $request, Ad $ad)
    {
        $data = $this->validated($request, $ad);
        $ad->update($data);

        return redirect()->route('backend.ads.index')->with('success', 'Ad updated.');
    }

    public function destroy(Ad $ad)
    {
        if ($ad->image_path) {
            Storage::disk('public')->delete($ad->image_path);
        }
        $ad->delete();

        return redirect()->route('backend.ads.index')->with('success', 'Ad deleted.');
    }

    private function validated(Request $request, ?Ad $ad = null): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'placement' => ['required', Rule::in(array_keys(Ad::PLACEMENTS))],
            'type' => ['required', Rule::in(['image', 'text'])],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,gif,webp', 'max:4096'],
            'image_url' => ['nullable', 'url', 'max:1000'],
            'headline' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:500'],
            'cta_label' => ['nullable', 'string', 'max:60'],
            'bg_color' => ['nullable', 'regex:/^#[0-9a-fA-F]{6}$/'],
            'link_url' => ['nullable', 'url', 'max:1000'],
            'start_at' => ['nullable', 'date'],
            'end_at' => ['nullable', 'date', 'after_or_equal:start_at'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['boolean'],
            'remove_image' => ['boolean'],
        ]);

        if ($request->hasFile('image')) {
            if ($ad?->image_path) {
                Storage::disk('public')->delete($ad->image_path);
            }
            $data['image_path'] = $request->file('image')->store('ads', 'public');
        } elseif ($request->boolean('remove_image') && $ad?->image_path) {
            Storage::disk('public')->delete($ad->image_path);
            $data['image_path'] = null;
        }

        if ($data['type'] === 'image' && ! ($data['image_path'] ?? $ad?->image_path) && empty($data['image_url'])) {
            abort(back()->withErrors(['image' => 'Upload an image or provide an image URL.'])->withInput());
        }

        $data['sort_order'] = $data['sort_order'] ?? 0;
        $data['is_active'] = $request->boolean('is_active');

        return collect($data)->except(['image', 'remove_image'])->all();
    }
}
