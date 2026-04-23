<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * مكتبة الفيديوهات — section مستقل على الـ frontend
     * فيديوهات تعليمية/وثائقية غير مربوطة بمنتج معين
     */
    public function up(): void
    {
        Schema::create('brand_videos', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique()->index();

            // العنوان بالعربي والإنجليزي
            $table->string('title_ar');
            $table->string('title_en')->nullable();
            $table->text('description_ar')->nullable();
            $table->text('description_en')->nullable();

            // روابط الفيديو
            $table->string('video_url');          // YouTube / Vimeo / S3 رابط الفيديو
            $table->string('thumbnail_url');       // الـ thumbnail الظاهرة قبل التشغيل
            $table->string('poster_url')->nullable(); // نسخة أعلى جودة من الـ thumbnail

            // بيانات العرض
            $table->string('duration', 10)->nullable(); // e.g. "12:43"
            $table->unsignedBigInteger('views_count')->default(0);

            // تحكم في الظهور
            $table->boolean('is_featured')->default(false)->index(); // الفيديو الكبير (اليمين)
            $table->boolean('is_active')->default(true)->index();
            $table->unsignedTinyInteger('sort_order')->default(0)->index();

            $table->unsignedBigInteger('created_by')->nullable();
            $table->foreign('created_by', 'fk_brand_videos_created_by')
                ->references('id')->on('users')->nullOnDelete();

            $table->timestamps();
            $table->softDeletes();

            $table->index(['is_active', 'sort_order'], 'idx_brand_videos_active_order');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('brand_videos');
    }
};
