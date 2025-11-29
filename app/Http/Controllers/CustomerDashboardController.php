<?php

namespace App\Http\Controllers;

use App\Models\Tour;
use App\Models\Booking;
use App\Models\Promotion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CustomerDashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        
        // Get user's bookings when booking system is implemented
        // For now, get featured tours
        $featuredTours = Tour::orderBy('created_at', 'desc')
            ->limit(6)
            ->get();

        // Get active promotions for banner
        $activePromotions = Promotion::active()
            ->orderBy('display_order')
            ->limit(3)
            ->get();

        return Inertia::render('customer/dashboard', [
            'user' => $user,
            'featuredTours' => $featuredTours,
            'activePromotions' => $activePromotions,
        ]);
    }

    public function bookings()
    {
        $user = Auth::user();
        
        // Get user's bookings with tour information
        $bookings = Booking::with(['tour'])
            ->where('customer_id', $user->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('customer/bookings', [
            'user' => $user,
            'bookings' => $bookings,
        ]);
    }

    public function cancelBooking(Booking $booking)
    {
        $user = Auth::user();

        // Verify the booking belongs to the current user
        if ($booking->customer_id !== $user->id) {
            return redirect()->back()->with('error', 'Unauthorized action.');
        }

        // Check if booking can be cancelled (not already cancelled or completed)
        if ($booking->status === 'cancelled') {
            return redirect()->back()->with('error', 'This booking is already cancelled.');
        }

        if ($booking->status === 'completed') {
            return redirect()->back()->with('error', 'Cannot cancel a completed booking.');
        }

        // Check if tour has already started
        $tourStartDate = new \DateTime($booking->tour->start_date);
        $now = new \DateTime();
        
        if ($tourStartDate <= $now) {
            return redirect()->back()->with('error', 'Cannot cancel a booking for a tour that has already started.');
        }

        // Update booking status to cancelled
        $booking->update([
            'status' => 'cancelled',
        ]);

        // Deduct points from user if points were earned
        if ($booking->points_earned > 0) {
            $user->decrement('points', $booking->points_earned);
        }

        return redirect()->back()->with('success', 'Booking cancelled successfully!');
    }
}
