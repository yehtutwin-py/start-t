<?php

use App\Http\Controllers\FaqController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified', 'dashboard.access'])->group(function () {
    Route::resource('faqs', FaqController::class);
});
