<?php

use App\Http\Controllers\CustomerController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified', 'dashboard.access'])->prefix('dashboard')->group(function () {
    Route::resource('customers', CustomerController::class);
});