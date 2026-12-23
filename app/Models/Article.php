<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Article extends Model
{
    protected $fillable = [
        'slug',
        'title',
        'kicker',
        'excerpt',
        'content',
        'category',
        'category_name',
        'division',
        'district',
        'upazila',
        'image_url',
        'video_url',
        'status',
        'author',
        'read_time',
        'views',
        'comments_count',
        'is_lead',
        'is_top',
        'is_breaking',
        'is_live',
        'published_at',
    ];

    protected $casts = [
        'content' => 'array',
        'views' => 'integer',
        'comments_count' => 'integer',
        'is_lead' => 'boolean',
        'is_top' => 'boolean',
        'is_breaking' => 'boolean',
        'is_live' => 'boolean',
        'published_at' => 'datetime',
    ];

    public function comments(): HasMany
    {
        return $this->hasMany(Comment::class);
    }

    /** Body blocks with image paths resolved by getPublicUrl (works with or without the storage symlink). */
    public function contentForDisplay(): ?array
    {
        return $this->content === null ? null : array_map(
            fn ($block) => preg_replace_callback('/(<img\s[^>]*?src=")([^"]+)(")/i', fn ($m) => $m[1].getPublicUrl(html_entity_decode($m[2])).$m[3], $block),
            $this->content,
        );
    }

    public function tags(): \Illuminate\Database\Eloquent\Relations\BelongsToMany
    {
        return $this->belongsToMany(Tag::class);
    }

    public function scopePublished($query)
    {
        return $query->where('status', 'published')
            ->where(fn ($q) => $q->whereNull('published_at')->orWhere('published_at', '<=', now()));
    }

    /** Articles whose effective publish date (published_at, else created_at) falls on $date (Y-m-d). */
    public function scopeOnDate($query, string $date)
    {
        return $query->whereRaw('DATE(COALESCE(published_at, created_at)) = ?', [$date]);
    }

    /**
     * Serialize to the shape the frontend NewsArticle type expects.
     */
    public function toNewsArray(): array
    {
        return $this->toListArray() + ['content' => $this->contentForDisplay(), 'tags' => $this->tags->map(fn ($t) => ['slug' => $t->slug, 'name' => $t->name])->values()];
    }

    /**
     * Slim version for listings (no full content body).
     */
    public function toListArray(): array
    {
        return [
            'id' => $this->slug,
            'title' => $this->title,
            'kicker' => $this->kicker,
            'excerpt' => $this->excerpt,
            'category' => $this->category,
            'categoryName' => $this->category_name,
            'division' => $this->division,
            'district' => $this->district,
            'upazila' => $this->upazila,
            'imageUrl' => getPublicUrl($this->image_url),
            'publishedAt' => \App\Support\BanglaTime::ago($this->published_at ?? $this->created_at),
            'publishedAtIso' => optional($this->published_at)->toIso8601String(),
            'author' => $this->author,
            'readTime' => $this->read_time,
            'views' => $this->views,
            'isLead' => $this->is_lead,
            'isTop' => $this->is_top,
            'isBreaking' => $this->is_breaking,
            'isLive' => $this->is_live,
            'commentsCount' => $this->approved_comments_count ?? $this->comments_count,
            'videoId' => Video::extractYoutubeId($this->video_url),
        ];
    }
}
