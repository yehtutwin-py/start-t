<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class CustomerController extends Controller
{
    /**
     * Display a listing of the customers.
     */
    public function index(Request $request): Response
    {
        $perPage = $request->get('per_page', 10);
        $search = $request->get('search', '');
        $nationality = $request->get('nationality', '');
        
        // Validate per_page parameter
        if (!in_array($perPage, [5, 10, 15, 25, 50])) {
            $perPage = 10;
        }

        $query = User::where('role', 'customer')
            ->with('customer');

        // Apply search filter
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%");
            });
        }

        // Apply nationality filter
        if ($nationality) {
            $query->whereHas('customer', function ($q) use ($nationality) {
                $q->where('nationality', $nationality);
            });
        }

        $customers = $query->orderBy('created_at', 'desc')
            ->paginate($perPage)
            ->withQueryString();

        // Get unique nationalities for filter dropdown
        $nationalities = Customer::distinct()->pluck('nationality')->filter()->sort()->values();

        return Inertia::render('customers', [
            'customers' => $customers,
            'filters' => [
                'search' => $search,
                'nationality' => $nationality,
            ],
            'nationalities' => $nationalities,
        ]);
    }

    /**
     * Show the form for creating a new customer.
     */
    public function create(): Response
    {
        return Inertia::render('customers/create');
    }

    /**
     * Store a newly created customer in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|lowercase|email|max:255|unique:users',
            'phone' => 'required|string|max:20|regex:/^[\+]?[0-9\s\-\(\)]+$/',
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'nationality' => 'required|string|max:255',
            'date_of_birth' => 'required|date|before:today',
            'member_points' => 'nullable|integer|min:0',
        ]);

        // Create user with customer role
        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'],
            'password' => Hash::make($validated['password']),
            'role' => 'customer'
        ]);

        // Create customer profile
        Customer::create([
            'user_id' => $user->id,
            'nationality' => $validated['nationality'],
            'date_of_birth' => $validated['date_of_birth'],
            'member_points' => $validated['member_points'] ?? 0,
        ]);

        return redirect()->route('customers.index')
            ->with('success', 'Customer created successfully.');
    }

    /**
     * Display the specified customer.
     */
    public function show(User $customer): Response
    {
        $customer->load('customer');

        return Inertia::render('customers/show', [
            'customer' => $customer
        ]);
    }

    /**
     * Show the form for editing the specified customer.
     */
    public function edit(User $customer): Response
    {
        $customer->load('customer');

        return Inertia::render('customers/edit', [
            'customer' => $customer
        ]);
    }

    /**
     * Update the specified customer in storage.
     */
    public function update(Request $request, User $customer)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|lowercase|email|max:255|unique:users,email,' . $customer->id,
            'phone' => 'required|string|max:20|regex:/^[\+]?[0-9\s\-\(\)]+$/',
            'password' => ['nullable', 'confirmed', Rules\Password::defaults()],
            'nationality' => 'required|string|max:255',
            'date_of_birth' => 'required|date|before:today',
            'member_points' => 'nullable|integer|min:0',
        ]);

        // Update user
        $userData = [
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'],
        ];

        if (!empty($validated['password'])) {
            $userData['password'] = Hash::make($validated['password']);
        }

        $customer->update($userData);

        // Update or create customer profile
        $customer->customer()->updateOrCreate(
            ['user_id' => $customer->id],
            [
                'nationality' => $validated['nationality'],
                'date_of_birth' => $validated['date_of_birth'],
                'member_points' => $validated['member_points'] ?? 0,
            ]
        );

        return redirect()->route('customers.index')
            ->with('success', 'Customer updated successfully.');
    }

    /**
     * Remove the specified customer from storage.
     */
    public function destroy(User $customer)
    {
        // Soft delete the customer profile
        $customer->customer?->delete();

        // Soft delete the user
        $customer->delete();

        return redirect()->route('customers.index')
            ->with('success', 'Customer deleted successfully.');
    }
}
