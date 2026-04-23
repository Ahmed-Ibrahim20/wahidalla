<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * شهادات العملاء — Customer Testimonials
     * يدعم رفع صورة العميل + تقييم بالنجوم
     */
    public function up(): void
    {
        Schema::create('testimonials', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique()->index();

            // بيانات العميل
            $table->string('customer_name');
            $table->string('customer_photo_url')->nullable(); // الصورة الشخصية المرفوعة
            $table->string('customer_photo_path')->nullable(); // المسار الداخلي (مش بيتعرضش)
            $table->string('customer_photo_disk')->nullable();
            $table->string('location')->nullable();           // e.g. "القاهرة، مصر"

            // نص الشهادة (عربي أساسي)
            $table->text('content_ar');
            $table->text('content_en')->nullable();

            // التقييم (1-5 نجوم)
            $table->unsignedTinyInteger('rating')->default(5);

            // المنتج اللي اشتراه (اختياري — لربط الشهادة بمنتج معين)
            $table->unsignedBigInteger('product_id')->nullable();
            $table->foreign('product_id', 'fk_testimonials_product_id')
                ->references('id')->on('products')->nullOnDelete();

            // التحكم في الظهور
            $table->boolean('is_featured')->default(false)->index(); // يظهر في الصفحة الرئيسية
            $table->boolean('is_active')->default(true)->index();
            $table->unsignedTinyInteger('sort_order')->default(0);

            $table->unsignedBigInteger('verified_by')->nullable();
            $table->foreign('verified_by', 'fk_testimonials_verified_by')
                ->references('id')->on('users')->nullOnDelete();

            $table->timestamps();
            $table->softDeletes();

            $table->index(['is_active', 'is_featured', 'sort_order'], 'idx_testimonials_display');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('testimonials');
    }
};
