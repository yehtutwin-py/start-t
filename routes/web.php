<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\FaqController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    // Get featured tours for the welcome page
    $featuredTours = \App\Models\Tour::orderBy('created_at', 'desc')
        ->limit(6)
        ->get();
    
    // Get active promotions for banner
    $activePromotions = \App\Models\Promotion::active()
        ->orderBy('display_order')
        ->limit(3)
        ->get();
    
    return Inertia::render('welcome', [
        'featuredTours' => $featuredTours,
        'activePromotions' => $activePromotions,
    ]);
})->name('home');

// Public FAQ page (accessible to everyone)
Route::get('/faq', [FaqController::class, 'publicIndex'])->name('faq.public');

// Public Contact Us page (accessible to everyone)
Route::get('/contact-us', [ContactController::class, 'showForm'])->name('contact.show');
Route::post('/contact-us', [ContactController::class, 'submitForm'])->name('contact.submit');

Route::middleware(['auth', 'verified', 'dashboard.access'])->prefix('dashboard')->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
require __DIR__.'/customer.php';
require __DIR__.'/customers.php';
require __DIR__.'/employees.php';
require __DIR__.'/tours.php';
require __DIR__.'/tour-types.php';
require __DIR__.'/promotions.php';
require __DIR__.'/bookings.php';
require __DIR__.'/faqs.php';
require __DIR__.'/contacts.php';
require __DIR__.'/reviews.php';
