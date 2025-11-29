<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class TourType extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'description',
        'icon',
        'color',
        'is_active',
        'order',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'order' => 'integer',
    ];

    /**
     * Boot the model.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($tourType) {
            if (empty($tourType->slug)) {
                $tourType->slug = Str::slug($tourType->name);
            }
        });

        static::updating(function ($tourType) {
            if ($tourType->isDirty('name') && empty($tourType->slug)) {
                $tourType->slug = Str::slug($tourType->name);
            }
        });
    }

    /**
     * Get the tours for this type.
     */
    public function tours()
    {
        return $this->hasMany(Tour::class, 'tour_type', 'slug');
    }
}
