<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\Tour;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Display the dashboard with analytics data.
     */
    public function index(): Response
    {
        // Customer Analytics
        $totalCustomers = User::where('role', 'customer')->count();
        $newCustomersThisMonth = User::where('role', 'customer')
            ->whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->count();
        
        $customersByNationality = User::where('role', 'customer')
            ->with('customer')
            ->get()
            ->groupBy(function ($user) {
                return $user->customer->nationality ?? 'Unknown';
            })
            ->map(function ($group) {
                return $group->count();
            })
            ->sortDesc()
            ->take(5);

        // Tour Analytics
        $totalTours = Tour::count();
        $activeTours = Tour::where('start_date', '>', now())->count();
        $toursThisMonth = Tour::whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->count();
        
        $toursByType = Tour::selectRaw('tour_type, COUNT(*) as count')
            ->groupBy('tour_type')
            ->orderBy('count', 'desc')
            ->get()
            ->pluck('count', 'tour_type');

        $averageTourPrice = Tour::avg('price');
        $totalTourRevenue = Tour::sum('price');

        $upcomingTours = Tour::where('start_date', '>', now())
            ->orderBy('start_date', 'asc')
            ->take(5)
            ->get();

        // Monthly trends for customers and tours
        $monthlyCustomers = [];
        $monthlyTours = [];
        
        for ($i = 5; $i >= 0; $i--) {
            $date = now()->subMonths($i);
            $monthlyCustomers[] = [
                'month' => $date->format('M Y'),
                'count' => User::where('role', 'customer')
                    ->whereMonth('created_at', $date->month)
                    ->whereYear('created_at', $date->year)
                    ->count()
            ];
            
            $monthlyTours[] = [
                'month' => $date->format('M Y'),
                'count' => Tour::whereMonth('created_at', $date->month)
                    ->whereYear('created_at', $date->year)
                    ->count()
            ];
        }

        return Inertia::render('dashboard', [
            'analytics' => [
                'customers' => [
                    'total' => $totalCustomers,
                    'newThisMonth' => $newCustomersThisMonth,
                    'byNationality' => $customersByNationality,
                    'monthlyTrend' => $monthlyCustomers,
                ],
                'tours' => [
                    'total' => $totalTours,
                    'active' => $activeTours,
                    'newThisMonth' => $toursThisMonth,
                    'byType' => $toursByType,
                    'averagePrice' => round($averageTourPrice, 2),
                    'totalRevenue' => $totalTourRevenue,
                    'upcoming' => $upcomingTours,
                    'monthlyTrend' => $monthlyTours,
                ],
            ]
        ]);
    }
}
