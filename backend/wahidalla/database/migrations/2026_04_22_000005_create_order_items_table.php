<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('order_items', function (Blueprint $table) {
            $table->id();

            $table->unsignedBigInteger('order_id')->index();
            $table->foreign('order_id', 'fk_order_items_order_id')
                ->references('id')->on('orders')->cascadeOnDelete();

            $table->unsignedBigInteger('product_id')->index();
            $table->foreign('product_id', 'fk_order_items_product_id')
                ->references('id')->on('products')->restrictOnDelete();

            $table->unsignedInteger('qty');
            $table->decimal('price_at_purchase', 12, 2)->comment('Snapshot of sale price at checkout');
            $table->decimal('cost_at_purchase', 12, 2)->comment('Snapshot of cost for profit calculation');
            $table->string('product_name_snapshot')->comment('Guard against product deletion/rename');
            $table->string('product_sku_snapshot');
            $table->json('options')->nullable()->comment('e.g. size, color');
            $table->timestamps();

            // Composite: quickly compute per-product revenue
            $table->index(['product_id', 'created_at'], 'idx_order_items_product_created');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('order_items');
    }
};
