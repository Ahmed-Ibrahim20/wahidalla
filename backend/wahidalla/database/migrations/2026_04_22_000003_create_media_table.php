<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * جدول ميديا المنتجات:
     * - كل منتج له صورة رئيسية واحدة (is_primary = true)
     * - وممكن يكون له صور فرعية إضافية (is_primary = false)
     * - أي صورة فرعية ممكن تكون نوعها image أو video
     */
    public function up(): void
    {
        // Drop the old generic media table first
        Schema::dropIfExists('media');

        Schema::create('product_media', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique()->index();

            // ربط بالمنتج
            $table->unsignedBigInteger('product_id')->index();
            $table->foreign('product_id', 'fk_product_media_product_id')
                ->references('id')
                ->on('products')
                ->cascadeOnDelete();

            // النوع: صورة أو فيديو
            $table->enum('type', ['image', 'video'])->default('image')->index();

            // روابط الملفات
            $table->string('url');                      // الرابط الأصلي
            $table->string('webp_url')->nullable();     // نسخة WebP للصور
            $table->string('avif_url')->nullable();     // نسخة AVIF للصور
            $table->string('poster_url')->nullable();   // Thumbnail للفيديو

            // معلومات التخزين (داخلية — مش بتتعرضش للـ frontend)
            $table->string('disk')->default('local');
            $table->string('path')->nullable();
            $table->string('mime_type', 100)->nullable();
            $table->unsignedBigInteger('file_size')->nullable();

            // معلومات العرض
            $table->string('alt_text')->nullable();
            $table->unsignedSmallInteger('width')->nullable();
            $table->unsignedSmallInteger('height')->nullable();
            $table->unsignedTinyInteger('sort_order')->default(0); // ترتيب العرض

            // الصورة الرئيسية (الغلاف)
            $table->boolean('is_primary')->default(false)->index();

            $table->timestamps();

            // Composite indexes لاستعلامات الجلب السريع
            $table->index(['product_id', 'is_primary'], 'idx_product_media_primary');
            $table->index(['product_id', 'sort_order'], 'idx_product_media_order');
            $table->index(['product_id', 'type'],       'idx_product_media_type');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('product_media');
    }
};
