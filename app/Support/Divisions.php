<?php

namespace App\Support;

/** Bangladesh's 8 divisions (key => [Bangla, English]) and their 64 districts. */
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

    private const DISTRICTS = [
        'dhaka' => ['ঢাকা', 'গাজীপুর', 'কিশোরগঞ্জ', 'মানিকগঞ্জ', 'মুন্সীগঞ্জ', 'নারায়ণগঞ্জ', 'নরসিংদী', 'টাঙ্গাইল', 'ফরিদপুর', 'গোপালগঞ্জ', 'মাদারীপুর', 'রাজবাড়ী', 'শরীয়তপুর'],
        'chittagong' => ['চট্টগ্রাম', 'কক্সবাজার', 'বান্দরবান', 'রাঙ্গামাটি', 'খাগড়াছড়ি', 'ফেনী', 'লক্ষ্মীপুর', 'নোয়াখালী', 'কুমিল্লা', 'চাঁদপুর', 'ব্রাহ্মণবাড়িয়া'],
        'rajshahi' => ['রাজশাহী', 'বগুড়া', 'জয়পুরহাট', 'নওগাঁ', 'নাটোর', 'চাঁপাইনবাবগঞ্জ', 'পাবনা', 'সিরাজগঞ্জ'],
        'khulna' => ['খুলনা', 'বাগেরহাট', 'চুয়াডাঙ্গা', 'যশোর', 'ঝিনাইদহ', 'কুষ্টিয়া', 'মাগুরা', 'মেহেরপুর', 'নড়াইল', 'সাতক্ষীরা'],
        'barishal' => ['বরিশাল', 'বরগুনা', 'ভোলা', 'ঝালকাঠি', 'পটুয়াখালী', 'পিরোজপুর'],
        'sylhet' => ['সিলেট', 'হবিগঞ্জ', 'মৌলভীবাজার', 'সুনামগঞ্জ'],
        'rangpur' => ['রংপুর', 'দিনাজপুর', 'গাইবান্ধা', 'কুড়িগ্রাম', 'লালমনিরহাট', 'নীলফামারী', 'পঞ্চগড়', 'ঠাকুরগাঁও'],
        'mymensingh' => ['ময়মনসিংহ', 'জামালপুর', 'নেত্রকোণা', 'শেরপুর'],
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
        $district = trim((string) $district);
        foreach (self::DISTRICTS as $key => $names) {
            if (in_array($district, $names, true)) {
                return $key;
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
