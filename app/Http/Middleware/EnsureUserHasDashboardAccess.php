<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserHasDashboardAccess
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        // Check if user is authenticated and has admin or employee role
        if (!$user || !in_array($user->role, ['admin', 'employee'])) {
            // Redirect to appropriate dashboard based on role
            if ($user && $user->role === 'customer') {
                return redirect()->route('customer.dashboard');
            }
            
            // If not authenticated, redirect to login
            return redirect()->route('login');
        }

        return $next($request);
    }
}
