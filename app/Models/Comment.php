<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Comment extends Model
{
    protected $fillable = ['article_id', 'parent_id', 'name', 'email', 'body', 'status', 'ip'];

    public function article(): BelongsTo
    {
        return $this->belongsTo(Article::class);
    }

    public function replies(): HasMany
    {
        return $this->hasMany(Comment::class, 'parent_id')->where('status', 'approved')->oldest();
    }

    /** Keep articles.comments_count equal to the number of approved comments. */
    protected static function booted(): void
    {
        $sync = fn (Comment $c) => Article::whereKey($c->article_id)->update([
            'comments_count' => static::where('article_id', $c->article_id)->where('status', 'approved')->count(),
        ]);
        static::saved($sync);
        static::deleted($sync);
    }

    public function toPublicArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'body' => $this->body,
            'createdAt' => $this->created_at->diffForHumans(),
            'replies' => $this->relationLoaded('replies')
                ? $this->replies->map->toPublicArray()->values() : [],
        ];
    }
}
