<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Video extends Model
{
    protected $fillable = [
        'title', 'type', 'youtube_url', 'youtube_id', 'category', 'duration',
        'is_featured', 'is_active', 'published_at',
    ];

    protected $casts = [
        'is_featured' => 'boolean',
        'is_active' => 'boolean',
        'published_at' => 'datetime',
    ];

    /** Pull the 11-char video id out of any common YouTube URL (watch, youtu.be, shorts, embed, live). */
    public static function extractYoutubeId(?string $url): ?string
    {
        if (! $url) {
            return null;
        }
        $url = trim($url);
        if (preg_match('/^[A-Za-z0-9_-]{11}$/', $url)) {
            return $url;
        }
        if (preg_match('~(?:youtube(?:-nocookie)?\.com/(?:watch\?(?:.*&)?v=|embed/|shorts/|live/|v/)|youtu\.be/)([A-Za-z0-9_-]{11})~', $url, $m)) {
            return $m[1];
        }

        return null;
    }

    public function toPublicArray(): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'type' => $this->type,
            'youtubeId' => $this->youtube_id,
            'thumbnailUrl' => "https://img.youtube.com/vi/{$this->youtube_id}/hqdefault.jpg",
            'duration' => $this->duration,
            'category' => $this->category,
            'publishedAt' => \App\Support\BanglaTime::ago($this->published_at ?? $this->created_at),
            'isFeatured' => $this->is_featured,
        ];
    }
}
