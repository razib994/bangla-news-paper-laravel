<?php

namespace App\Support;

/** Bangladesh's 8 divisions (key => [Bangla, English]) and their 64 districts; districts and upazilas live in resources/js/data/bd-geo.json (shared with the frontend). */
class Divisions
{
    public const LIST = [
        'dhaka' => ['ঢাকা', 'Dhaka'],
        'chittagong' => ['চট্টগ্রাম', 'Chattogram'],
        'rajshahi' => ['রাজশাহী', 'Rajshahi'],
        'khulna' => ['খুলনা', 'Khulna'],
        'barishal' => ['বরিশাল', 'Barishal'],
        'sylhet' => ['সিলেট', 'Sylhet'],
        'rangpur' => ['রংপুর', 'Rangpur'],
        'mymensingh' => ['ময়মনসিংহ', 'Mymensingh'],
    ];

    public static function keys(): array
    {
        return array_keys(self::LIST);
    }

    public static function name(?string $key): ?string
    {
        return self::LIST[$key][0] ?? null;
    }

    /** Division key for a district name (Bangla), or null when unknown. */
    public static function forDistrict(?string $district): ?string
    {
        $district = \Normalizer::normalize(trim((string) $district), \Normalizer::FORM_C);
        $geo = json_decode(file_get_contents(resource_path('js/data/bd-geo.json')), true);

        foreach ($geo as $division) {
            if (in_array($district, array_column($division['districts'], 'name'), true)) {
                return $division['key'];
            }
        }

        return null;
    }

    /** For the admin dropdown / frontend: [{key,name,en}] */
    public static function options(): array
    {
        return collect(self::LIST)->map(fn ($n, $k) => ['key' => $k, 'name' => $n[0], 'en' => $n[1]])->values()->all();
    }
}
