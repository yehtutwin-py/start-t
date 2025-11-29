<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Tour extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'name',
        'description',
        'start_date',
        'end_date',
        'price',
        'capacity',
        'points',
        'tour_type',
        'image'
    ];

    protected $casts = [
        'start_date' => 'datetime',
        'end_date' => 'datetime',
        'price' => 'decimal:2',
        'points' => 'integer',
    ];

    /**
     * Get the gallery images for the tour.
     */
    public function galleryImages()
    {
        return $this->hasMany(TourGalleryImage::class)->orderBy('order');
    }

    /**
     * Get the reviews for the tour.
     */
    public function reviews()
    {
        return $this->hasMany(Review::class)->latest();
    }

    /**
     * Get the average rating for the tour.
     */
    public function averageRating()
    {
        return $this->reviews()->avg('rating');
    }

    /**
     * Get the total number of reviews.
     */
    public function reviewsCount()
    {
        return $this->reviews()->count();
    }
}
