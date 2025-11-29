<?php

use App\Http\Controllers\TourTypeController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified', 'dashboard.access'])->group(function () {
    Route::resource('tour-types', TourTypeController::class);
});
