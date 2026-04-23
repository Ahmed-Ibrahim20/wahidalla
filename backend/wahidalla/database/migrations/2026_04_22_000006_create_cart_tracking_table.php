<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('cart_tracking', function (Blueprint $table) {
            $table->id();
            // Lightweight: no uuid needed, internal analytics table
            $table->string('session_id', 100)->index();

            $table->unsignedBigInteger('user_id')->nullable()->index();
            $table->foreign('user_id', 'fk_cart_tracking_user_id')
                ->references('id')->on('users')->nullOnDelete();

            $table->unsignedBigInteger('product_id')->index();
            $table->foreign('product_id', 'fk_cart_tracking_product_id')
                ->references('id')->on('products')->cascadeOnDelete();

            $table->enum('action', ['view', 'add', 'remove', 'checkout_initiated'])->index();

            // Attribution
            $table->string('utm_source')->nullable();
            $table->string('utm_medium')->nullable();
            $table->string('utm_campaign')->nullable();
            $table->string('referrer')->nullable();

            // Device / Fingerprinting
            $table->string('ip_address', 45)->nullable();
            $table->string('user_agent')->nullable();
            $table->enum('device_type', ['mobile', 'tablet', 'desktop', 'unknown'])->default('unknown');
            $table->string('country_code', 3)->nullable();

            $table->timestamp('tracked_at')->useCurrent()->index();

            // Composite for abandonment queries
            $table->index(['session_id', 'action'], 'idx_cart_session_action');
            $table->index(['product_id', 'action', 'tracked_at'], 'idx_cart_product_action_time');
            $table->index(['user_id', 'action'], 'idx_cart_user_action');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cart_tracking');
    }
};
