<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\BookingConfirmed;
use App\Mail\BookingRejected;
use App\Mail\BookingStatusChanged;
use Inertia\Inertia;

class BookingController extends Controller
{
    public function index(Request $request)
    {
        $perPage = $request->input('per_page', 10);
        $search = $request->get('search', '');
        $status = $request->get('status', '');
        $tourId = $request->get('tour_id', '');
        
        $query = Booking::with(['customer', 'tour']);

        // Apply search filter (search by customer name or tour name)
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->whereHas('customer', function ($subQ) use ($search) {
                    $subQ->where('name', 'like', "%{$search}%")
                         ->orWhere('email', 'like', "%{$search}%");
                })
                ->orWhereHas('tour', function ($subQ) use ($search) {
                    $subQ->where('name', 'like', "%{$search}%");
                });
            });
        }

        // Apply status filter
        if ($status) {
            $query->where('status', $status);
        }

        // Apply tour filter
        if ($tourId) {
            $query->where('tour_id', $tourId);
        }

        $bookings = $query->orderBy('created_at', 'desc')
            ->paginate($perPage)
            ->withQueryString();

        // Get unique statuses and tours for filter dropdowns
        $statuses = ['pending', 'confirmed', 'cancelled', 'completed'];
        $tours = \App\Models\Tour::select('id', 'name')->orderBy('name')->get();

        return Inertia::render('bookings', [
            'bookings' => $bookings,
            'filters' => [
                'search' => $search,
                'status' => $status,
                'tour_id' => $tourId,
            ],
            'statuses' => $statuses,
            'tours' => $tours,
        ]);
    }

    public function show(Booking $booking)
    {
        $booking->load(['customer', 'tour']);
        
        return Inertia::render('bookings/show', [
            'booking' => $booking,
        ]);
    }

    public function update(Request $request, Booking $booking)
    {
        $request->validate([
            'status' => 'required|in:pending,confirmed,cancelled,completed',
        ]);

        $oldStatus = $booking->status;
        $newStatus = $request->status;

        // If booking is being cancelled and points were earned, deduct them
        if ($newStatus === 'cancelled' && $oldStatus !== 'cancelled' && $booking->points_earned > 0) {
            $booking->customer->decrement('points', $booking->points_earned);
        }

        // If booking is being uncancelled and points should be restored
        if ($oldStatus === 'cancelled' && $newStatus !== 'cancelled' && $booking->points_earned > 0) {
            $booking->customer->increment('points', $booking->points_earned);
        }

        $booking->update([
            'status' => $newStatus,
        ]);

        // Reload relationships for email
        $booking->load(['customer', 'tour']);

        // Send appropriate email based on status change
        if ($oldStatus !== $newStatus) {
            if ($newStatus === 'confirmed') {
                Mail::to($booking->customer->email)->send(new BookingConfirmed($booking));
            } elseif ($newStatus === 'cancelled') {
                Mail::to($booking->customer->email)->send(new BookingRejected($booking));
            } else {
                // For any other status changes (pending, completed, etc.)
                Mail::to($booking->customer->email)->send(new BookingStatusChanged($booking, $oldStatus));
            }
        }

        return redirect()->back()->with('success', 'Booking status updated successfully!');
    }

    public function destroy(Booking $booking)
    {
        $booking->delete();

        return redirect()->route('bookings.index')->with('success', 'Booking deleted successfully!');
    }
}
