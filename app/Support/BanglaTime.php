<?php

namespace App\Support;

use Carbon\CarbonInterface;

/** Bangla "x আগে" / date text derived from a timestamp (so editors only set published_at). */
class BanglaTime
{
    private const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];

    public static function digits(string|int $n): string
    {
        return strtr((string) $n, ['0' => '০', '1' => '১', '2' => '২', '3' => '৩', '4' => '৪', '5' => '৫', '6' => '৬', '7' => '৭', '8' => '৮', '9' => '৯']);
    }

    public static function ago(?CarbonInterface $at): ?string
    {
        if (! $at) {
            return null;
        }

        $now = now();
        if ($at->greaterThan($now)) {
            return self::date($at);
        }

        $min = (int) $at->diffInMinutes($now);
        if ($min < 1) {
            return 'এইমাত্র';
        }
        if ($min < 60) {
            return self::digits($min).' মিনিট আগে';
        }
        if ($min < 1440) {
            return self::digits(intdiv($min, 60)).' ঘণ্টা আগে';
        }
        if ($min < 1440 * 7) {
            return self::digits(intdiv($min, 1440)).' দিন আগে';
        }

        return self::date($at);
    }

    public static function date(CarbonInterface $at): string
    {
        return self::digits($at->day).' '.self::MONTHS[$at->month - 1].', '.self::digits($at->year);
    }
}
