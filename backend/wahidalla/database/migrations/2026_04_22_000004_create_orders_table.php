<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique()->index(); // Public-facing ID (never expose the int ID)

            // Customer info (guest checkout allowed)
            $table->unsignedBigInteger('user_id')->nullable()->index();
            $table->foreign('user_id', 'fk_orders_user_id')->references('id')->on('users')->nullOnDelete();
            $table->string('customer_name');
            $table->string('customer_phone', 20);
            $table->string('customer_email')->nullable();

            // Address
            $table->string('governorate')->nullable();
            $table->string('city')->nullable();
            $table->text('address_details')->nullable();

            // Financials
            $table->decimal('subtotal', 12, 2);
            $table->decimal('shipping_cost', 12, 2)->default(0);
            $table->decimal('discount_amount', 12, 2)->default(0);
            $table->decimal('total_amount', 12, 2)->index();

            // Payment
            $table->enum('payment_method', ['cod', 'bank_transfer', 'vodafone_cash', 'instapay'])
                ->default('cod')
                ->index();
            $table->string('receipt_url')->nullable()->comment('Bank transfer receipt image');
            $table->string('receipt_disk')->nullable()->comment('s3, local, cloudinary');
            $table->string('receipt_path')->nullable();

            // Status workflow
            $table->enum('status', [
                'pending',
                'awaiting_receipt',   // Bank transfer: waiting for receipt upload
                'processing',         // Receipt verified / COD confirmed
                'shipping',
                'delivered',
                'completed',
                'cancelled',
                'refunded',
            ])->default('pending')->index();

            // Marketing / Attribution
            $table->string('utm_source')->nullable()->index();
            $table->string('utm_medium')->nullable();
            $table->string('utm_campaign')->nullable();
            $table->json('utm_data')->nullable();

            $table->text('notes')->nullable();
            $table->timestamp('verified_at')->nullable()->comment('When admin approved the receipt');
            $table->unsignedBigInteger('verified_by')->nullable();
            $table->foreign('verified_by', 'fk_orders_verified_by')->references('id')->on('users')->nullOnDelete();
            $table->timestamps();
            $table->softDeletes();

            // Composite indexes for admin filtering
            $table->index(['status', 'created_at']);
            $table->index(['payment_method', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
