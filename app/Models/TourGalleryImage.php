<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TourGalleryImage extends Model
{
    protected $fillable = [
        'tour_id',
        'image_path',
        'caption',
        'order',
    ];

    /**
     * Get the tour that owns the gallery image.
     */
    public function tour(): BelongsTo
    {
        return $this->belongsTo(Tour::class);
    }
}
