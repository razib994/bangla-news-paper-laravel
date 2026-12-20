<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Ad extends Model
{
    public const PLACEMENTS = [
        'header' => 'Header (top of every page)',
        'home_top' => 'Homepage – top banner',
        'home_middle' => 'Homepage – middle banner',
        'home_bottom' => 'Homepage – bottom banner',
        'sidebar_top' => 'Hero sidebar – top',
        'sidebar_bottom' => 'Hero sidebar – bottom',
        'category' => 'Category page',
        'article' => 'Article page (below content)',
        'sticky_bottom' => 'Sticky bottom bar',
    ];

    protected $fillable = [
        'title', 'placement', 'type', 'image_path', 'image_url', 'headline', 'description',
        'cta_label', 'bg_color', 'link_url', 'start_at', 'end_at', 'is_active', 'sort_order',
    ];

    protected $casts = [
        'start_at' => 'datetime',
        'end_at' => 'datetime',
        'is_active' => 'boolean',
    ];

    public function scopeLive($query)
    {
        return $query->where('is_active', true)
            ->where(fn ($q) => $q->whereNull('start_at')->orWhere('start_at', '<=', now()))
            ->where(fn ($q) => $q->whereNull('end_at')->orWhere('end_at', '>=', now()));
    }

    public function imageSrc(): ?string
    {
        return $this->image_path ? '/storage/'.$this->image_path : $this->image_url;
    }

    public function toPublicArray(): array
    {
        return [
            'id' => $this->id,
            'type' => $this->type,
            'placement' => $this->placement,
            'imageUrl' => $this->imageSrc(),
            'headline' => $this->headline ?: $this->title,
            'description' => $this->description,
            'ctaLabel' => $this->cta_label,
            'bgColor' => $this->bg_color,
            'hasLink' => (bool) $this->link_url,
            'clickUrl' => $this->link_url ? route('frontend.ads.click', $this) : null,
        ];
    }
}
