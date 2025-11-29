<?php

use App\Http\Controllers\TourController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified', 'dashboard.access'])->prefix('dashboard')->group(function () {
    Route::resource('tours', TourController::class);
});
