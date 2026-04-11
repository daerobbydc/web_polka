<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Download extends Model
{
    protected $fillable = [
        'title',
        'category',
        'description',
        'file_path',
        'file_type',
        'file_size',
        'download_count',
        'is_active',
    ];

    /** @use HasFactory<\Database\Factories\DownloadFactory> */
    use HasFactory;
}
