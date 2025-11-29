<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Booking;
use App\Models\User;
use App\Models\Tour;

class BookingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get all users with customer role and tours
        $customers = User::where('role', 'customer')->get();
        $tours = Tour::all();

        if ($customers->isEmpty() || $tours->isEmpty()) {
            return;
        }

        $statuses = ['pending', 'confirmed', 'cancelled', 'completed'];

        // Create 20 sample bookings
        for ($i = 0; $i < 50; $i++) {
            $customer = $customers->random();
            $tour = $tours->random();
            $status = $statuses[array_rand($statuses)];

            Booking::create([
                'customer_id' => $customer->id,
                'tour_id' => $tour->id,
                'booking_date' => fake()->dateTimeBetween('-3 months', '+2 months'),
                'status' => $status,
                'total_prices' => $tour->price,
                'created_at' => fake()->dateTimeBetween('-6 months', 'now'),
                'updated_at' => fake()->dateTimeBetween('-1 month', 'now'),
            ]);
        }
    }
}
