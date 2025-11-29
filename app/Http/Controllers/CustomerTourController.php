<?php

namespace App\Http\Controllers;

use App\Models\Tour;
use App\Models\Booking;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class CustomerTourController extends Controller
{
    public function index(Request $request)
    {
        $query = Tour::query();

        // Filter by date range
        if ($request->filled('start_date')) {
            $query->where('start_date', '>=', $request->start_date);
        }

        if ($request->filled('end_date')) {
            $query->where('end_date', '<=', $request->end_date);
        }

        // Filter by tour type (status)
        if ($request->filled('tour_type')) {
            $query->where('tour_type', $request->tour_type);
        }

        // Sorting
        $sortBy = $request->input('sort_by', 'created_at');
        $sortOrder = $request->input('sort_order', 'desc');
        
        // Validate sort fields
        $allowedSortFields = ['created_at', 'start_date', 'price', 'name'];
        if (in_array($sortBy, $allowedSortFields)) {
            $query->orderBy($sortBy, $sortOrder);
        } else {
            $query->orderBy('created_at', 'desc');
        }

        $tours = $query->paginate(12)->withQueryString();

        // Get unique tour types for filter dropdown
        $tourTypes = Tour::select('tour_type')
            ->distinct()
            ->orderBy('tour_type')
            ->pluck('tour_type');

        return Inertia::render('customer/tours/index', [
            'tours' => $tours,
            'tourTypes' => $tourTypes,
            'filters' => [
                'start_date' => $request->start_date,
                'end_date' => $request->end_date,
                'tour_type' => $request->tour_type,
                'sort_by' => $sortBy,
                'sort_order' => $sortOrder,
            ],
        ]);
    }

    public function show(Tour $tour)
    {
        $user = Auth::user();
        $hasBooked = false;
        $userReview = null;

        // Check if user is logged in and has already booked this tour
        if ($user) {
            $hasBooked = Booking::where('customer_id', $user->id)
                ->where('tour_id', $tour->id)
                ->whereIn('status', ['pending', 'confirmed'])
                ->exists();

            // Get user's review if exists
            $userReview = $tour->reviews()->where('user_id', $user->id)->first();
        }

        // Load gallery images and reviews with user info
        $tour->load(['galleryImages', 'reviews.user']);

        return Inertia::render('customer/tours/show', [
            'tour' => $tour,
            'hasBooked' => $hasBooked,
            'userReview' => $userReview,
            'averageRating' => round($tour->averageRating(), 1),
            'reviewsCount' => $tour->reviewsCount(),
            'relatedTours' => Tour::where('id', '!=', $tour->id)
                ->where('tour_type', $tour->tour_type)
                ->limit(3)
                ->get(),
        ]);
    }

    public function book(Request $request, Tour $tour)
    {
        Log::info('Booking request received', ['tour_id' => $tour->id, 'user_id' => Auth::id()]);

        $user = Auth::user();

        // Check if user is authenticated
        if (!$user) {
            Log::warning('Unauthenticated booking attempt');
            return redirect()->route('login')->with('error', 'Please login to book a tour.');
        }

        // Check if user has customer role
        if ($user->role !== 'customer') {
            Log::warning('Non-customer booking attempt', ['user_role' => $user->role]);
            return back()->with('error', 'Only customers can book tours.');
        }

        // Check if user has already booked this tour
        $existingBooking = Booking::where('customer_id', $user->id)
            ->where('tour_id', $tour->id)
            ->whereIn('status', ['pending', 'confirmed'])
            ->first();

        if ($existingBooking) {
            Log::info('Duplicate booking attempt', ['existing_booking_id' => $existingBooking->id]);
            return back()->with('error', 'You have already booked this tour.');
        }

        // Check if tour is in the future
        if (new \DateTime($tour->start_date) <= new \DateTime()) {
            Log::warning('Past tour booking attempt', ['tour_start_date' => $tour->start_date]);
            return back()->with('error', 'Cannot book tours that have already started.');
        }

        try {
            // Create the booking
            $booking = Booking::create([
                'customer_id' => $user->id,
                'tour_id' => $tour->id,
                'booking_date' => now(),
                'status' => 'pending',
                'total_prices' => $tour->price,
                'points_earned' => $tour->points,
            ]);

            // Award points to user immediately upon booking
            $user->increment('points', $tour->points);

            Log::info('created booking', [
                'booking' => $booking
            ]);

            Log::info('Booking created successfully', ['booking_id' => $booking->id]);
            return back()->with('success', 'Tour booked successfully! Your booking is pending confirmation.');
        } catch (\Exception $e) {
            Log::error('Booking creation failed', ['error' => $e->getMessage()]);
            return back()->with('error', 'Failed to book tour. Please try again.');
        }
    }
}
