<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Setting extends Model
{
    /** @use HasFactory<\Database\Factories\SettingFactory> */
    use HasFactory;

    protected $fillable = [
        'key',
        'value',
        'type',
        'group',
        'label',
        'description',
        'sort_order',
    ];

    /**
     * Get a setting value by key
     */
    public static function get(string $key, ?string $default = null): ?string
    {
        return cache()->remember("setting_{$key}", 3600, function () use ($key, $default) {
            $setting = static::where('key', $key)->first();
            return $setting ? $setting->value : $default;
        });
    }

    /**
     * Get a setting value by key (alias for get)
     */
    public static function value(string $key, ?string $default = null): ?string
    {
        return static::get($key, $default);
    }

    /**
     * Get a setting value by key (alias for get)
     */
    public static function getValue(string $key, ?string $default = null): ?string
    {
        return static::get($key, $default);
    }

    /**
     * Set a setting value by key
     */
    public static function set(string $key, ?string $value): void
    {
        static::updateOrCreate(
            ['key' => $key],
            ['value' => $value]
        );
    }

    /**
     * Get all settings as key-value array
     */
    public static function allAsArray(): array
    {
        return cache()->remember('app_settings_array', 3600, function () {
            return static::all()->pluck('value', 'key')->toArray();
        });
    }

    /**
     * Get settings by group
     */
    public static function byGroup(string $group)
    {
        return static::where('group', $group)
            ->orderBy('sort_order')
            ->orderBy('label')
            ->get();
    }

    /**
     * Get all settings grouped by group
     */
    public static function allGrouped(): array
    {
        return static::orderBy('sort_order')
            ->orderBy('label')
            ->get()
            ->groupBy('group')
            ->toArray();
    }

    /**
     * Get image URL for image type settings
     */
    public function getImageUrl(): ?string
    {
        if ($this->type !== 'image' || !$this->value) {
            return null;
        }

        if (filter_var($this->value, FILTER_VALIDATE_URL)) {
            return $this->value;
        }

        return Storage::disk('public')->url($this->value);
    }

    /**
     * Get boolean value for boolean type settings
     */
    public function getBooleanValue(): bool
    {
        if ($this->type !== 'boolean') {
            return false;
        }

        return in_array($this->value, ['1', 'true', 'yes', 'on'], true);
    }

    /**
     * Get casted value based on type
     */
    public function getCastedValue(): mixed
    {
        return match($this->type) {
            'boolean' => $this->getBooleanValue(),
            'number' => (float) $this->value,
            'image' => $this->getImageUrl(),
            default => $this->value,
        };
    }

    /**
     * Boot the model
     */
    protected static function boot(): void
    {
        parent::boot();

        static::saved(function () {
            // Clear cache when settings are updated
            cache()->forget('app_settings');
            cache()->forget('app_settings_public');
            cache()->forget('app_settings_array');
            // We can't easily forget all setting_{key} without a tag or clearing all, 
            // but the most important ones are the arrays used in layouts.
            // For individual keys, we could use a tag if using Redis/Memcached.
        });

        static::deleted(function () {
            // Clear cache when settings are deleted
            cache()->forget('app_settings');
            cache()->forget('app_settings_public');
            cache()->forget('app_settings_array');
        });
    }
}