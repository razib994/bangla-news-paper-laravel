<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use Illuminate\Database\Seeder;

/** Stores the default header/footer settings so they show up in /backend/site-settings. Never overwrites saved values. */
class SiteSettingsSeeder extends Seeder
{
    public function run(): void
    {
        foreach (SiteSetting::DEFAULTS as $key => $value) {
            SiteSetting::firstOrCreate(['key' => $key], ['value' => $value]);
        }
        SiteSetting::forget();
    }
}
