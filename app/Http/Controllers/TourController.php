<?php

namespace App\Http\Controllers;

use App\Models\Tour;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class TourController extends Controller
{
    /**
     * Display a listing of the tours.
     */
    public function index(Request $request): Response
    {
        $perPage = $request->get('per_page', 10);
        $search = $request->get('search', '');
        $tourType = $request->get('tour_type', '');
        $priceMin = $request->get('price_min', '');
        $priceMax = $request->get('price_max', '');
        
        // Validate per_page parameter
        if (!in_array($perPage, [5, 10, 15, 25, 50])) {
            $perPage = 10;
        }

        $query = Tour::query();

        // Apply search filter
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        // Apply tour type filter
        if ($tourType) {
            $query->where('tour_type', $tourType);
        }

        // Apply price range filters
        if ($priceMin !== '') {
            $query->where('price', '>=', (float) $priceMin);
        }
        if ($priceMax !== '') {
            $query->where('price', '<=', (float) $priceMax);
        }

        $tours = $query->orderBy('start_date', 'desc')
            ->paginate($perPage)
            ->withQueryString();

        // Get unique tour types for filter dropdown
        $tourTypes = Tour::distinct()->pluck('tour_type')->filter()->sort()->values();

        return Inertia::render('tours', [
            'tours' => $tours,
            'filters' => [
                'search' => $search,
                'tour_type' => $tourType,
                'price_min' => $priceMin,
                'price_max' => $priceMax,
            ],
            'tourTypes' => $tourTypes,
        ]);
    }

    /**
     * Show the form for creating a new tour.
     */
    public function create(): Response
    {
        $tourTypes = \App\Models\TourType::where('is_active', true)
            ->orderBy('order')
            ->orderBy('name')
            ->get(['id', 'name', 'slug']);

        return Inertia::render('tours/create', [
            'tourTypes' => $tourTypes,
        ]);
    }

    /**
     * Store a newly created tour in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'start_date' => 'required|date|after_or_equal:today',
            'end_date' => 'required|date|after:start_date',
            'price' => 'required|numeric|min:0',
            'capacity' => 'required|integer|min:1',
            'points' => 'required|integer|min:0',
            'tour_type' => 'required|string|max:255',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'gallery_images.*' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        // Handle main image upload
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('tours', 'public');
            $validated['image'] = $imagePath;
        }

        $tour = Tour::create($validated);

        // Handle gallery images upload
        if ($request->hasFile('gallery_images')) {
            foreach ($request->file('gallery_images') as $index => $image) {
                $imagePath = $image->store('tours/gallery', 'public');
                $tour->galleryImages()->create([
                    'image_path' => $imagePath,
                    'order' => $index,
                ]);
            }
        }

        return redirect()->route('tours.index')
            ->with('success', 'Tour created successfully.');
    }

    /**
     * Display the specified tour.
     */
    public function show(Tour $tour): Response
    {
        $tour->load(['galleryImages', 'reviews.user']);
        
        return Inertia::render('tours/show', [
            'tour' => $tour,
            'averageRating' => round($tour->averageRating(), 1),
            'reviewsCount' => $tour->reviewsCount(),
        ]);
    }

    /**
     * Show the form for editing the specified tour.
     */
    public function edit(Tour $tour): Response
    {
        $tour->load('galleryImages');
        
        $tourTypes = \App\Models\TourType::where('is_active', true)
            ->orderBy('order')
            ->orderBy('name')
            ->get(['id', 'name', 'slug']);
        
        return Inertia::render('tours/edit', [
            'tour' => $tour,
            'tourTypes' => $tourTypes,
        ]);
    }

    /**
     * Update the specified tour in storage.
     */
    public function update(Request $request, Tour $tour)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'price' => 'required|numeric|min:0',
            'capacity' => 'required|integer|min:1',
            'points' => 'required|integer|min:0',
            'tour_type' => 'required|string|max:255',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'gallery_images.*' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'remove_gallery_images' => 'nullable|array',
            'remove_gallery_images.*' => 'integer|exists:tour_gallery_images,id',
        ]);

        // Handle main image upload
        if ($request->hasFile('image')) {
            // Delete old image if exists
            if ($tour->image) {
                Storage::disk('public')->delete($tour->image);
            }
            $imagePath = $request->file('image')->store('tours', 'public');
            $validated['image'] = $imagePath;
        }

        $tour->update($validated);

        // Handle gallery image removal
        if ($request->has('remove_gallery_images')) {
            foreach ($request->remove_gallery_images as $imageId) {
                $galleryImage = $tour->galleryImages()->find($imageId);
                if ($galleryImage) {
                    Storage::disk('public')->delete($galleryImage->image_path);
                    $galleryImage->delete();
                }
            }
        }

        // Handle new gallery images upload
        if ($request->hasFile('gallery_images')) {
            $currentMaxOrder = $tour->galleryImages()->max('order') ?? -1;
            foreach ($request->file('gallery_images') as $index => $image) {
                $imagePath = $image->store('tours/gallery', 'public');
                $tour->galleryImages()->create([
                    'image_path' => $imagePath,
                    'order' => $currentMaxOrder + $index + 1,
                ]);
            }
        }

        return redirect()->route('tours.index')
            ->with('success', 'Tour updated successfully.');
    }

    /**
     * Remove the specified tour from storage.
     */
    public function destroy(Tour $tour)
    {
        // Delete main image if exists
        if ($tour->image) {
            Storage::disk('public')->delete($tour->image);
        }

        // Delete all gallery images
        foreach ($tour->galleryImages as $galleryImage) {
            Storage::disk('public')->delete($galleryImage->image_path);
        }

        $tour->delete();

        return redirect()->route('tours.index')
            ->with('success', 'Tour deleted successfully.');
    }
}
