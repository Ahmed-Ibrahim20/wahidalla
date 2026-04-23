<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Payment account details managed by admin.
     *
     * Each row = one account/number for a specific payment type.
     * Example rows:
     *   bank_transfer | Banque Misr    | 0123456789012345 | Ahmed Mostafa | ...
     *   vodafone_cash | Vodafone Cash  | 01012345678      | Ahmed Mostafa | ...
     *   instapay      | InstaPay       | ahmed@instapay   | Ahmed Mostafa | ...
     */
    public function up(): void
    {
        Schema::create('payment_accounts', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique()->index();

            $table->enum('type', ['bank_transfer', 'vodafone_cash', 'instapay'])
                ->index();

            $table->string('label');       // e.g. "Banque Misr", "Vodafone Cash", "InstaPay"
            $table->string('account_name'); // اسم صاحب الحساب
            $table->string('account_number'); // رقم الحساب/المحفظة/الـ IPA Address

            // Bank-specific fields (null for wallets)
            $table->string('bank_name')->nullable();   // e.g. "Banque Misr", "CIB", "NBE"
            $table->string('branch')->nullable();       // فرع البنك (اختياري)
            $table->string('iban')->nullable();         // للتحويلات الدولية

            // Instructions shown to the customer (bilingual)
            $table->text('instructions_ar')->nullable();
            $table->text('instructions_en')->nullable();

            $table->string('qr_code_url')->nullable(); // QR code للمحافظ الإلكترونية
            $table->boolean('is_active')->default(true)->index();
            $table->unsignedTinyInteger('sort_order')->default(0);

            $table->unsignedBigInteger('created_by')->nullable();
            $table->foreign('created_by', 'fk_payment_accounts_created_by')
                ->references('id')->on('users')->nullOnDelete();

            $table->timestamps();
            $table->softDeletes();

            $table->index(['type', 'is_active'], 'idx_payment_accounts_type_active');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payment_accounts');
    }
};
