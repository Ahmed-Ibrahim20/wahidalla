<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique()->index();
            $table->string('name_ar');
            $table->string('name_en');
            $table->string('slug')->unique()->index(); // Critical: Heavily queried
            $table->text('description_ar')->nullable();
            $table->text('description_en')->nullable();
            $table->string('sku')->unique()->index();
            $table->foreignId('category_id')
                ->constrained('categories')
                ->restrictOnDelete()
                ->index(); // Critical: Heavily queried
            $table->decimal('base_price', 12, 2);
            $table->decimal('sale_price', 12, 2)->nullable();
            $table->decimal('cost_price', 12, 2)->comment('Internal only — never expose to frontend');
            $table->unsignedInteger('stock_qty')->default(0);
            $table->boolean('is_limited_edition')->default(false)->index();
            $table->boolean('is_active')->default(true)->index(); // Critical: Heavily queried (status)
            $table->decimal('rating', 3, 2)->default(0.00);
            $table->unsignedInteger('reviews_count')->default(0);
            $table->json('meta')->nullable()->comment('SEO metadata: title, description, keywords');
            $table->json('specifications')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
            $table->softDeletes();

            // Composite indexes for common query patterns
            $table->index(['category_id', 'is_active']);
            $table->index(['is_active', 'sale_price']);
            $table->index(['is_limited_edition', 'is_active']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
