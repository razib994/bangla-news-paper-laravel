<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Tag extends Model
{
    protected $fillable = ['name', 'slug'];

    public function articles(): BelongsToMany
    {
        return $this->belongsToMany(Article::class);
    }

    /** Tags from a comma-separated string (max 10, case-insensitive duplicates dropped), created when new. */
    public static function idsFromString(?string $names): array
    {
        return collect(explode(',', (string) $names))
            ->map(fn ($n) => trim(preg_replace('/\s+/u', ' ', $n)))
            ->filter()
            ->unique(fn ($n) => mb_strtolower($n))
            ->take(10)
            ->map(function ($name) {
                // Bangla-friendly slug: keep letters/marks/digits, like article slugs.
                $slug = trim(preg_replace('/[^\p{L}\p{M}\p{N}]+/u', '-', mb_strtolower($name)), '-') ?: md5($name);

                return static::firstOrCreate(['slug' => $slug], ['name' => $name])->id;
            })
            ->values()
            ->all();
    }
}
