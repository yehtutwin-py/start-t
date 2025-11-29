<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('bookings', function (Blueprint $table) {
            $table->string('payment_method')->nullable()->after('status'); // KBZ Pay, Wave Pay, etc.
            $table->string('payment_proof')->nullable()->after('payment_method'); // Screenshot/receipt upload
            $table->string('payment_status')->default('unpaid')->after('payment_proof'); // unpaid, pending, paid, failed
            $table->text('payment_notes')->nullable()->after('payment_status'); // Admin notes
            $table->timestamp('paid_at')->nullable()->after('payment_notes');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('bookings', function (Blueprint $table) {
            $table->dropColumn(['payment_method', 'payment_proof', 'payment_status', 'payment_notes', 'paid_at']);
        });
    }
};
