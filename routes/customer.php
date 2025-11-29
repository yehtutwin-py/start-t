<?php

use App\Http\Controllers\Customer\PaymentController;
use App\Http\Controllers\Customer\ProfileController;
use App\Http\Controllers\CustomerDashboardController;
use App\Http\Controllers\CustomerPromotionController;
use App\Http\Controllers\CustomerTourController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/customer/dashboard', [CustomerDashboardController::class, 'index'])->name('customer.dashboard');
    Route::get('/customer/bookings', [CustomerDashboardController::class, 'bookings'])->name('customer.bookings');
    Route::post('/customer/bookings/{booking}/cancel', [CustomerDashboardController::class, 'cancelBooking'])->name('customer.bookings.cancel');
    Route::get('/customer/tours', [CustomerTourController::class, 'index'])->name('customer.tours.index');
    Route::get('/customer/tours/{tour}', [CustomerTourController::class, 'show'])->name('customer.tours.show');
    Route::post('/customer/tours/{tour}/book', [CustomerTourController::class, 'book'])->name('customer.tours.book');
    Route::get('/customer/promotions', [CustomerPromotionController::class, 'index'])->name('customer.promotions');
    
    // Payment routes
    Route::get('/customer/bookings/{booking}/payment', [PaymentController::class, 'show'])->name('customer.bookings.payment');
    Route::post('/customer/bookings/{booking}/payment', [PaymentController::class, 'store'])->name('customer.bookings.payment.store');
    
    // Profile routes
    Route::get('/customer/profile', [ProfileController::class, 'edit'])->name('customer.profile.edit');
    Route::put('/customer/profile', [ProfileController::class, 'update'])->name('customer.profile.update');
    Route::put('/customer/profile/password', [ProfileController::class, 'updatePassword'])->name('customer.profile.password');
});
