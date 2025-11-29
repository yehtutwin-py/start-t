<?php

use App\Http\Controllers\ReviewController;
use Illuminate\Support\Facades\Route;

// Customer review routes (must be authenticated)
Route::middleware('auth')->group(function () {
    Route::post('/tours/{tour}/reviews', [ReviewController::class, 'store'])->name('reviews.store');
    Route::patch('/reviews/{review}', [ReviewController::class, 'update'])->name('reviews.update');
    Route::delete('/reviews/{review}', [ReviewController::class, 'destroy'])->name('reviews.destroy');
});
