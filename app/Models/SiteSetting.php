<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;

class SiteSetting extends Model
{
    protected $primaryKey = 'key';

    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = ['key', 'value'];

    /** Editable text settings and their defaults (used until the admin saves a value). */
    public const DEFAULTS = [
        'site_name' => '৭১ বাংলা',
        'tagline' => 'আমাদের বাংলা, আমাদের কথা',
        'editor_name' => 'কে. এম. জিয়াউল হক',
        'publisher_name' => '৭১ বাংলা মিডিয়া লিমিটেড',
        'address' => 'প্লট নং-১৪, ব্লক-বি, বনশ্রী, রামপুরা, ঢাকা-১২১৯',
        'phone' => '+৮৮০ ২ ৭২২৩০০০, ৭২২৩০০১',
        'email' => 'info@71bangla.com',
        'facebook_url' => '',
        'youtube_url' => '',
        'twitter_url' => '',
        'instagram_url' => '',
        'linkedin_url' => '',
        'copyright_text' => '© ২০২৬ 71bangla.com | এই ওয়েবসাইটের কোনো লেখা, ছবি বা অডিও-ভিডিও কনটেন্ট অনুমতি ছাড়া প্রকাশ বা প্রচার সম্পূর্ণ বেআইনি।',
    ];

    /** Uploaded files, stored as paths on the public disk. */
    public const FILES = ['logo', 'footer_logo'];

    public const DEFAULT_LOGO = '/assets/images/logo/logo.png';

    public static function values(): array
    {
        return Cache::rememberForever('site_settings', function () {
            return Schema::hasTable('site_settings') ? static::pluck('value', 'key')->all() : [];
        });
    }

    public static function forget(): void
    {
        Cache::forget('site_settings');
    }

    /** Settings in the shape shared with the frontend. */
    public static function forFrontend(): array
    {
        $v = static::values();
        $out = [];
        foreach (self::DEFAULTS as $key => $default) {
            $out[$key] = ($v[$key] ?? null) !== null && $v[$key] !== '' ? $v[$key] : $default;
        }
        // Explicitly emptied optional fields stay empty (e.g. cleared social links).
        foreach (['tagline', 'facebook_url', 'youtube_url', 'twitter_url', 'instagram_url', 'linkedin_url'] as $k) {
            $out[$k] = $v[$k] ?? self::DEFAULTS[$k];
        }
        $logo = getPublicUrl(! empty($v['logo']) ? $v['logo'] : self::DEFAULT_LOGO);
        $out['logo'] = $logo;
        $out['footer_logo'] = ! empty($v['footer_logo']) ? getPublicUrl($v['footer_logo']) : $logo;

        return $out;
    }
}
