<?php

namespace App\Traits;

use Illuminate\Support\Str;

trait HasSEO
{
    /**
     * Boot the trait.
     */
    protected static function bootHasSEO()
    {
        static::creating(function ($model) {
            $model->generateSEOFields();
        });

        static::updating(function ($model) {
            $model->generateSEOFields();
        });
    }

    /**
     * Generate SEO fields if they are empty.
     */
    public function generateSEOFields()
    {
        // Slug
        if (empty($this->slug) && !empty($this->title)) {
            $this->slug = Str::slug($this->title);
        }

        // Meta Title
        if (empty($this->meta_title) && !empty($this->title)) {
            $this->meta_title = $this->title;
        }

        // Excerpt & Meta Description from Content
        if (!empty($this->content)) {
            $plainText = strip_tags($this->content);
            $plainText = preg_replace('/\s+/', ' ', $plainText);
            $plainText = trim($plainText);

            if (empty($this->excerpt)) {
                $this->excerpt = Str::limit($plainText, 160);
            }

            if (empty($this->meta_description)) {
                $this->meta_description = Str::limit($plainText, 160);
            }
        }
    }
}
