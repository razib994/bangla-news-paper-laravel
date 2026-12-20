<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Schema;

/** Static pages (About, Advertise, Privacy, Contact…) edited from the backend. */
class Page extends Model
{
    protected $fillable = ['slug', 'title', 'body', 'show_in_footer', 'is_active', 'sort_order'];

    protected $casts = ['show_in_footer' => 'boolean', 'is_active' => 'boolean', 'sort_order' => 'integer'];

    public function scopeLive($q)
    {
        return $q->where('is_active', true);
    }

    /** Footer link list shared with every frontend page. */
    public static function footerLinks(): array
    {
        if (! Schema::hasTable('pages')) {
            return [];
        }

        return static::live()->where('show_in_footer', true)->orderBy('sort_order')->orderBy('id')
            ->get(['slug', 'title'])->map(fn ($p) => ['slug' => $p->slug, 'title' => $p->title])->all();
    }
}
