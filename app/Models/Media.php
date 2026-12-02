<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;

class Media extends Model
{
    use HasFactory;

    protected $table = 'media';

    protected $fillable = [
        'filename',
        'original_name',
        'mime_type',
        'extension',
        'size',
        'dimensions',
        'alt_text',
        'title',
        'folder',
        'user_id',
    ];

    protected $appends = [
        'url',
        'formatted_size',
        'is_image',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function getUrlAttribute(): string
    {
        return asset('storage/' . $this->filename);
    }

    public function getIsImageAttribute(): bool
    {
        return str_starts_with($this->mime_type, 'image/');
    }

    public function getFormattedSizeAttribute(): string
    {
        $bytes = $this->size;
        if ($bytes >= 1073741824) {
            return number_format($bytes / 1073741824, 2) . ' GB';
        } elseif ($bytes >= 1048576) {
            return number_format($bytes / 1048576, 2) . ' MB';
        } elseif ($bytes >= 1024) {
            return number_format($bytes / 1024, 2) . ' KB';
        }
        return $bytes . ' B';
    }

    public function scopeSearch($query, $search)
    {
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('original_name', 'like', "%{$search}%")
                  ->orWhere('title', 'like', "%{$search}%")
                  ->orWhere('alt_text', 'like', "%{$search}%");
            });
        }
        return $query;
    }

    public function scopeType($query, $type)
    {
        if ($type === 'image') {
            $query->where('mime_type', 'like', 'image/%');
        } elseif ($type === 'document') {
            $query->where(function ($q) {
                $q->where('mime_type', 'like', '%pdf%')
                  ->orWhere('mime_type', 'like', '%word%')
                  ->orWhere('mime_type', 'like', '%document%')
                  ->orWhere('mime_type', 'like', '%excel%')
                  ->orWhere('mime_type', 'like', '%sheet%')
                  ->orWhere('extension', 'in', ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'zip', 'rar']);
            });
        }
        return $query;
    }

    protected static function booted()
    {
        static::deleting(function ($media) {
            if ($media->filename && Storage::disk('public')->exists($media->filename)) {
                Storage::disk('public')->delete($media->filename);
            }
        });
    }
}
