<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Booking extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'customer_id',
        'tour_id',
        'booking_date',
        'status',
        'total_prices',
        'points_earned',
        'points_used',
        'points_discount',
        'payment_method',
        'payment_proof',
        'payment_status',
        'payment_notes',
        'paid_at',
    ];

    protected $casts = [
        'booking_date' => 'date',
        'total_prices' => 'decimal:2',
        'points_earned' => 'integer',
        'points_used' => 'integer',
        'points_discount' => 'decimal:2',
        'paid_at' => 'datetime',
    ];

    /**
     * Get the customer that owns the booking.
     */
    public function customer()
    {
        return $this->belongsTo(User::class, 'customer_id');
    }

    /**
     * Get the tour that owns the booking.
     */
    public function tour()
    {
        return $this->belongsTo(Tour::class);
    }
}
