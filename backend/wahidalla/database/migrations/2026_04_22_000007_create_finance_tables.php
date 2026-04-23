<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('expenses', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique()->index();
            $table->enum('category', [
                'marketing',
                'shipping',
                'sourcing',
                'rent',
                'salaries',
                'packaging',
                'other',
            ])->index();
            $table->decimal('amount', 12, 2);
            $table->date('expense_date')->index();
            $table->text('description')->nullable();
            $table->string('receipt_url')->nullable();
            $table->string('receipt_disk')->nullable();
            $table->string('receipt_path')->nullable();

            $table->unsignedBigInteger('created_by')->nullable();
            $table->foreign('created_by', 'fk_expenses_created_by')
                ->references('id')->on('users')->nullOnDelete();

            $table->timestamps();
            $table->softDeletes();

            $table->index(['category', 'expense_date'], 'idx_expenses_category_date');
        });

        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique()->index();
            $table->enum('type', ['revenue', 'expense', 'refund'])->index();
            $table->decimal('amount', 12, 2);

            $table->unsignedBigInteger('order_id')->nullable()->index();
            $table->foreign('order_id', 'fk_transactions_order_id')
                ->references('id')->on('orders')->nullOnDelete();

            $table->unsignedBigInteger('expense_id')->nullable()->index();
            $table->foreign('expense_id', 'fk_transactions_expense_id')
                ->references('id')->on('expenses')->nullOnDelete();

            $table->date('transaction_date')->index();
            $table->enum('status', ['pending', 'completed', 'failed', 'reversed'])->default('completed')->index();
            $table->string('reference')->nullable()->comment('External payment reference or bank slip number');
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->index(['type', 'transaction_date'], 'idx_transactions_type_date');
            $table->index(['status', 'transaction_date'], 'idx_transactions_status_date');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transactions');
        Schema::dropIfExists('expenses');
    }
};
