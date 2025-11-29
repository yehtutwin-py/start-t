<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Update bookings to set points_earned from their tour's points
        DB::statement('
            UPDATE bookings 
            SET points_earned = (
                SELECT points 
                FROM tours 
                WHERE tours.id = bookings.tour_id
            )
            WHERE points_earned = 0
        ');

        // Update users' total points based on their confirmed/completed bookings
        DB::statement('
            UPDATE users 
            SET points = (
                SELECT COALESCE(SUM(points_earned), 0)
                FROM bookings 
                WHERE bookings.customer_id = users.id 
                AND bookings.status IN ("pending", "confirmed", "completed")
            )
        ');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Optionally reset points
        DB::statement('UPDATE bookings SET points_earned = 0');
        DB::statement('UPDATE users SET points = 0');
    }
};
