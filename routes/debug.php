<?php

// Debug route to check booking data
Route::get('/debug/bookings', function() {
    $booking = \App\Models\Booking::with(['customer', 'tour'])->first();
    
    if (!$booking) {
        return response()->json(['error' => 'No bookings found']);
    }
    
    return response()->json([
        'booking_id' => $booking->id,
        'customer_id' => $booking->customer_id,
        'customer_name' => $booking->customer ? $booking->customer->name : 'No customer found',
        'customer_email' => $booking->customer ? $booking->customer->email : 'No customer found',
        'tour_name' => $booking->tour ? $booking->tour->name : 'No tour found',
        'status' => $booking->status,
        'total_prices' => $booking->total_prices,
    ]);
});
