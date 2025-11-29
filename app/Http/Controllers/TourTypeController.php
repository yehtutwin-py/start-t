<?php

namespace App\Http\Controllers;

use App\Models\TourType;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TourTypeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $perPage = $request->get('per_page', 10);
        
        if (!in_array($perPage, [5, 10, 15, 25, 50])) {
            $perPage = 10;
        }

        $tourTypes = TourType::withCount('tours')
            ->orderBy('order')
            ->orderBy('name')
            ->paginate($perPage)
            ->withQueryString();

        return Inertia::render('tour-types/index', [
            'tourTypes' => $tourTypes,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('tour-types/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:tour_types',
            'description' => 'nullable|string',
            'icon' => 'required|string|max:255',
            'color' => 'required|string|max:255',
            'is_active' => 'boolean',
            'order' => 'integer|min:0',
        ]);

        TourType::create($validated);

        return redirect()->route('tour-types.index')
            ->with('success', 'Tour type created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(TourType $tourType): Response
    {
        $tourType->loadCount('tours');
        
        return Inertia::render('tour-types/show', [
            'tourType' => $tourType,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(TourType $tourType): Response
    {
        $tourType->loadCount('tours');

        return Inertia::render('tour-types/edit', [
            'tourType' => $tourType,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, TourType $tourType)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:tour_types,name,' . $tourType->id,
            'description' => 'nullable|string',
            'icon' => 'required|string|max:255',
            'color' => 'required|string|max:255',
            'is_active' => 'boolean',
            'order' => 'integer|min:0',
        ]);

        $tourType->update($validated);

        return redirect()->route('tour-types.index')
            ->with('success', 'Tour type updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(TourType $tourType)
    {
        // Check if tour type is being used by any tours
        if ($tourType->tours()->count() > 0) {
            return redirect()->back()
                ->with('error', 'Cannot delete tour type that is being used by tours.');
        }

        $tourType->delete();

        return redirect()->route('tour-types.index')
            ->with('success', 'Tour type deleted successfully.');
    }
}
