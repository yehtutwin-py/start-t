<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class PaymentController extends Controller
{
    public function show(Booking $booking)
    {
        // Ensure the booking belongs to the authenticated customer
        if ($booking->customer_id !== Auth::id()) {
            abort(403, 'Unauthorized access to this booking');
        }

        // Load tour relationship
        $booking->load('tour');

        $user = Auth::user();
        
        // Define how much 1 point is worth (e.g., 1 point = $0.10)
        $pointsValue = 0.10;

        return Inertia::render('customer/bookings/payment', [
            'booking' => $booking,
            'userPoints' => $user->points ?? 0,
            'pointsValue' => $pointsValue,
        ]);
    }

    public function store(Request $request, Booking $booking)
    {
        // Ensure the booking belongs to the authenticated customer
        if ($booking->customer_id !== Auth::id()) {
            abort(403, 'Unauthorized access to this booking');
        }

        $user = Auth::user();
        $pointsValue = 0.10; // How much 1 point is worth
        
        // Check if user wants to use points
        $usePoints = $request->boolean('use_points');
        $pointsToUse = $request->input('points_to_use', 0);
        
        // Calculate points discount
        $pointsDiscount = 0;
        if ($usePoints && $pointsToUse > 0) {
            // Validate points
            if ($pointsToUse > $user->points) {
                return back()->withErrors(['points' => 'Insufficient points']);
            }
            
            $maxPointsCanUse = floor($booking->total_prices / $pointsValue);
            if ($pointsToUse > $maxPointsCanUse) {
                return back()->withErrors(['points' => 'Points exceed booking amount']);
            }
            
            $pointsDiscount = $pointsToUse * $pointsValue;
        }
        
        $finalPrice = $booking->total_prices - $pointsDiscount;
        
        // If fully paid with points
        if ($finalPrice == 0 && $usePoints) {
            DB::transaction(function () use ($booking, $user, $pointsToUse, $pointsDiscount) {
                // Deduct points from user
                $user->decrement('points', $pointsToUse);
                
                // Update booking
                $booking->update([
                    'payment_method' => 'points',
                    'payment_status' => 'paid',
                    'paid_at' => now(),
                    'points_used' => $pointsToUse,
                    'points_discount' => $pointsDiscount,
                    'status' => 'confirmed',
                ]);
            });
            
            return redirect()->route('customer.bookings')
                ->with('success', 'Booking confirmed! Payment completed using your reward points.');
        }
        
        // Validate the request for partial/full payment with payment method
        $validated = $request->validate([
            'payment_method' => 'required|string|in:kbz_pay,wave_pay,cb_pay,aya_pay',
            'payment_proof' => 'required|image|mimes:jpeg,png,jpg|max:5120', // 5MB max
        ]);

        // Handle payment proof upload
        if ($request->hasFile('payment_proof')) {
            // Delete old payment proof if exists
            if ($booking->payment_proof) {
                Storage::disk('public')->delete($booking->payment_proof);
            }

            $path = $request->file('payment_proof')->store('payments', 'public');
            $validated['payment_proof'] = $path;
        }

        // Update booking with payment information
        DB::transaction(function () use ($booking, $validated, $usePoints, $pointsToUse, $pointsDiscount, $user) {
            if ($usePoints && $pointsToUse > 0) {
                // Deduct points from user
                $user->decrement('points', $pointsToUse);
            }
            
            $booking->update([
                'payment_method' => $validated['payment_method'],
                'payment_proof' => $validated['payment_proof'],
                'payment_status' => 'pending', // Changed from 'unpaid' to 'pending' for review
                'points_used' => $pointsToUse,
                'points_discount' => $pointsDiscount,
            ]);
        });

        $message = $usePoints && $pointsToUse > 0 
            ? "Payment submitted with {$pointsToUse} points discount! We will review and confirm shortly."
            : 'Payment submitted successfully! We will review and confirm shortly.';

        return redirect()->route('customer.bookings')
            ->with('success', $message);
    }
}
