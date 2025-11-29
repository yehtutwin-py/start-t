<?php

use App\Http\Controllers\PromotionController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified', 'dashboard.access'])->group(function () {
    Route::resource('promotions', PromotionController::class);
});
