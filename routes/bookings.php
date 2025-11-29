<?php

use App\Http\Controllers\BookingController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified', 'dashboard.access'])->prefix('dashboard')->group(function () {
    Route::resource('bookings', BookingController::class);
});
