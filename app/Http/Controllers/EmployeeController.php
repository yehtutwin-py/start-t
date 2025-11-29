<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class EmployeeController extends Controller
{
    /**
     * Display a listing of the employees.
     */
    public function index(Request $request): Response
    {
        $perPage = $request->get('per_page', 10);
        $search = $request->get('search', '');
        $position = $request->get('position', '');
        
        // Validate per_page parameter
        if (!in_array($perPage, [5, 10, 15, 25, 50])) {
            $perPage = 10;
        }

        $query = User::where('role', 'employee')
            ->with('employee');

        // Apply search filter
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%");
            });
        }

        // Apply position filter
        if ($position) {
            $query->whereHas('employee', function ($q) use ($position) {
                $q->where('position', $position);
            });
        }

        $employees = $query->orderBy('created_at', 'desc')
            ->paginate($perPage)
            ->withQueryString();

        // Get unique positions for filter dropdown
        $positions = Employee::distinct()->pluck('position')->filter()->sort()->values();

        return Inertia::render('employees', [
            'employees' => $employees,
            'filters' => [
                'search' => $search,
                'position' => $position,
            ],
            'positions' => $positions,
        ]);
    }

    /**
     * Show the form for creating a new employee.
     */
    public function create(): Response
    {
        return Inertia::render('employees/create');
    }

    /**
     * Store a newly created employee in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|lowercase|email|max:255|unique:users',
            'phone' => 'required|string|max:20|regex:/^[\+]?[0-9\s\-\(\)]+$/',
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'position' => 'required|string|max:255',
            'hire_date' => 'required|date|before_or_equal:today',
        ]);

        // Create user with employee role
        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'],
            'password' => Hash::make($validated['password']),
            'role' => 'employee'
        ]);

        // Create employee profile
        Employee::create([
            'user_id' => $user->id,
            'position' => $validated['position'],
            'hire_date' => $validated['hire_date'],
        ]);

        return redirect()->route('employees.index')
            ->with('success', 'Employee created successfully.');
    }

    /**
     * Display the specified employee.
     */
    public function show(User $employee): Response
    {
        $employee->load('employee');

        return Inertia::render('employees/show', [
            'employee' => $employee
        ]);
    }

    /**
     * Show the form for editing the specified employee.
     */
    public function edit(User $employee): Response
    {
        $employee->load('employee');

        return Inertia::render('employees/edit', [
            'employee' => $employee
        ]);
    }

    /**
     * Update the specified employee in storage.
     */
    public function update(Request $request, User $employee)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|lowercase|email|max:255|unique:users,email,' . $employee->id,
            'phone' => 'required|string|max:20|regex:/^[\+]?[0-9\s\-\(\)]+$/',
            'password' => ['nullable', 'confirmed', Rules\Password::defaults()],
            'position' => 'required|string|max:255',
            'hire_date' => 'required|date|before_or_equal:today',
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

        $employee->update($userData);

        // Update or create employee profile
        $employee->employee()->updateOrCreate(
            ['user_id' => $employee->id],
            [
                'position' => $validated['position'],
                'hire_date' => $validated['hire_date'],
            ]
        );

        return redirect()->route('employees.index')
            ->with('success', 'Employee updated successfully.');
    }

    /**
     * Remove the specified employee from storage.
     */
    public function destroy(User $employee)
    {
        // Soft delete the employee profile
        $employee->employee?->delete();

        // Soft delete the user
        $employee->delete();

        return redirect()->route('employees.index')
            ->with('success', 'Employee deleted successfully.');
    }
}
