<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        // Seed customers, employees, tours, and bookings
        $this->call([
            CustomerSeeder::class,
            EmployeeSeeder::class,
            TourSeeder::class,
            BookingSeeder::class,
            FaqSeeder::class,
        ]);
    }
}
