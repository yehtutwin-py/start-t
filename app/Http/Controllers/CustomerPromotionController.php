<?php

namespace App\Http\Controllers;

use App\Models\Promotion;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CustomerPromotionController extends Controller
{
    public function index()
    {
        $promotions = Promotion::active()
            ->with('tour')
            ->orderBy('display_order')
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('customer/promotions', [
            'promotions' => $promotions,
        ]);
    }
}
