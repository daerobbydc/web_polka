<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Traits\HasSEO;

class Page extends Model
{
    use HasSEO;

    protected $fillable = [
        'title',
        'slug',
        'content',
        'excerpt',
        'meta_title',
        'meta_description',
        'featured_image',
        'status',
        'is_homepage',
        'custom_css',
        'builder_data',
        'sort_order',
        'views',
    ];

    protected $casts = [
        'is_homepage' => 'boolean',
        'views' => 'integer',
        'builder_data' => 'array',
    ];

    /**
     * Check if page is published.
     */
    public function getIsPublishedAttribute(): bool
    {
        return $this->status === 'published';
    }

    /**
     * Boot the model.
     */
    protected static function boot()
    {
        parent::boot();
    }

    /**
     * Scope for published pages.
     */
    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }

    /**
     * Scope for homepage.
     */
    public function scopeHomepage($query)
    {
        return $query->where('is_homepage', true);
    }

    /**
     * Get the route key for the model.
     */
    public function getRouteKeyName()
    {
        return 'slug';
    }

    /**
     * Resolve route binding using slug.
     */
    public function resolveRouteBinding($value, $field = null)
    {
        return $this->where('slug', $value)->firstOrFail();
    }
}