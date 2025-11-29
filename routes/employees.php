<?php

use App\Http\Controllers\EmployeeController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified', 'dashboard.access'])->prefix('dashboard')->group(function () {
    Route::resource('employees', EmployeeController::class);
});