<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class SiteSettingController extends Controller
{
    public function edit(): Response
    {
        $site = SiteSetting::forFrontend();
        $stored = SiteSetting::values();

        return Inertia::render('backend/site-settings', [
            'settings' => collect(SiteSetting::DEFAULTS)->map(fn ($d, $k) => $stored[$k] ?? $d)->all(),
            'logo' => $site['logo'],
            'footerLogo' => $site['footer_logo'],
            'hasCustomLogo' => ! empty($stored['logo']),
            'hasCustomFooterLogo' => ! empty($stored['footer_logo']),
        ]);
    }

    public function update(Request $request)
    {
        $rules = [
            'site_name' => ['required', 'string', 'max:100'],
            'tagline' => ['nullable', 'string', 'max:200'],
            'editor_name' => ['nullable', 'string', 'max:150'],
            'publisher_name' => ['nullable', 'string', 'max:150'],
            'address' => ['nullable', 'string', 'max:300'],
            'phone' => ['nullable', 'string', 'max:100'],
            'email' => ['nullable', 'email', 'max:150'],
            'copyright_text' => ['nullable', 'string', 'max:500'],
            'logo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp,gif', 'max:3072'],
            'footer_logo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp,gif', 'max:3072'],
            'remove_logo' => ['boolean'],
            'remove_footer_logo' => ['boolean'],
        ];
        foreach (['facebook_url', 'youtube_url', 'twitter_url', 'instagram_url', 'linkedin_url'] as $k) {
            $rules[$k] = ['nullable', 'url', 'max:300'];
        }
        $data = $request->validate($rules);

        $stored = SiteSetting::values();

        foreach (array_keys(SiteSetting::DEFAULTS) as $key) {
            SiteSetting::updateOrCreate(['key' => $key], ['value' => $data[$key] ?? '']);
        }

        foreach (SiteSetting::FILES as $key) {
            $old = $stored[$key] ?? null;
            if ($request->hasFile($key)) {
                $old && Storage::disk('public')->delete($old);
                SiteSetting::updateOrCreate(['key' => $key], ['value' => $request->file($key)->store('site', 'public')]);
            } elseif ($request->boolean("remove_{$key}") && $old) {
                Storage::disk('public')->delete($old);
                SiteSetting::updateOrCreate(['key' => $key], ['value' => null]);
            }
        }

        SiteSetting::forget();

        return back()->with('success', 'Site settings saved.');
    }
}
