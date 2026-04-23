<?php

declare(strict_types=1);

use App\Http\Controllers\Api\AnalyticsController;
use App\Http\Controllers\Api\BrandVideoController;
use App\Http\Controllers\Api\CartTrackController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\PaymentAccountController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\TestimonialController;
use App\Http\Controllers\Auth\AuthController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes — Wahed Bellah Backend
|--------------------------------------------------------------------------
|
| Rate Limiting:
|   - Public API    → 120 req/min
|   - Checkout      → 10 req/min (bot prevention)
|   - Cart Tracking → 60 req/min
|   - Auth Login    → 5 req/min (brute-force prevention)
|   - Admin API     → 300 req/min (authenticated internal)
|
*/

// ── 🔓 Authentication ────────────────────────────────────────────────────
Route::prefix('auth')->controller(AuthController::class)->group(function (): void {
    Route::post('/register', 'register')
        ->middleware('throttle:5,1')
        ->name('auth.register');

    Route::post('/login', 'login')
        ->middleware('throttle:5,1')  // 5 attempts per minute
        ->name('auth.login');

    Route::post('/logout', 'logout')
        ->middleware('auth:sanctum')
        ->name('auth.logout');

    Route::get('/me', 'me')
        ->middleware('auth:sanctum')
        ->name('auth.me');
});

// ── 🌐 Public API (Frontend) ─────────────────────────────────────────────
Route::middleware('throttle:120,1')->group(function (): void {

    // Categories (cached — very fast)
    Route::get('/categories', [CategoryController::class, 'index'])
        ->name('categories.index');

    // Payment accounts grouped by type (cached — shown at checkout)
    Route::get('/payment-accounts', [PaymentAccountController::class, 'index'])
        ->name('payment-accounts.index');

    // Brand Videos — مكتبة الفيديوهات (section مستقل، cached)
    Route::get('/videos', [BrandVideoController::class, 'index'])
        ->name('videos.index');

    // شهادات العملاء (cached)
    Route::get('/testimonials', [TestimonialController::class, 'index'])
        ->name('testimonials.index');

    // Products
    Route::get('/products', [ProductController::class, 'index'])
        ->name('products.index');

    Route::get('/products/{slug}', [ProductController::class, 'show'])
        ->name('products.show');

    // Cart Tracking (behavioral analytics)
    Route::post('/cart/track', [CartTrackController::class, 'store'])
        ->middleware('throttle:60,1')
        ->name('cart.track');

    // Checkout
    Route::post('/orders', [OrderController::class, 'store'])
        ->middleware('throttle:10,1')  // Strict: 10 checkouts/min max
        ->name('orders.store');

    // Receipt upload (bank transfer workflow)
    Route::post('/orders/{order}/receipt', [OrderController::class, 'uploadReceipt'])
        ->middleware('throttle:5,1')
        ->name('orders.receipt');
});

// ── 🛡️ Admin API (Sanctum-protected) ─────────────────────────────────────
Route::middleware(['auth:sanctum', 'throttle:300,1'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function (): void {

        // Products CRUD
        Route::get('/products', [ProductController::class, 'adminIndex'])->name('products.index');
        Route::post('/products', [ProductController::class, 'store'])->name('products.store');
        Route::put('/products/{product}', [ProductController::class, 'update'])->name('products.update');
        Route::delete('/products/{product}', [ProductController::class, 'destroy'])->name('products.destroy');

        // Orders Management
        Route::get('/orders', [OrderController::class, 'adminIndex'])->name('orders.index');
        Route::get('/orders/{order}', [OrderController::class, 'adminShow'])->name('orders.show');
        Route::patch('/orders/{order}/status', [OrderController::class, 'updateStatus'])->name('orders.status');
        Route::post('/orders/{order}/verify-receipt', [OrderController::class, 'verifyReceipt'])->name('orders.verify-receipt');

        // Analytics & Finance
        Route::get('/analytics', [AnalyticsController::class, 'summary'])->name('analytics.summary');
        Route::get('/analytics/funnel', [AnalyticsController::class, 'funnel'])->name('analytics.funnel');
        Route::get('/analytics/abandoned-carts', [AnalyticsController::class, 'abandonedCarts'])->name('analytics.abandoned');

        // Payment Accounts CRUD
        Route::get('/payment-accounts', [PaymentAccountController::class, 'adminIndex'])->name('payment-accounts.index');
        Route::post('/payment-accounts', [PaymentAccountController::class, 'store'])->name('payment-accounts.store');
        Route::put('/payment-accounts/{account}', [PaymentAccountController::class, 'update'])->name('payment-accounts.update');
        Route::patch('/payment-accounts/{account}/toggle', [PaymentAccountController::class, 'toggle'])->name('payment-accounts.toggle');
        Route::delete('/payment-accounts/{account}', [PaymentAccountController::class, 'destroy'])->name('payment-accounts.destroy');

        // Brand Videos CRUD — مكتبة الفيديوهات
        Route::get('/videos', [BrandVideoController::class, 'adminIndex'])->name('videos.index');
        Route::post('/videos', [BrandVideoController::class, 'store'])->name('videos.store');
        Route::put('/videos/{video}', [BrandVideoController::class, 'update'])->name('videos.update');
        Route::delete('/videos/{video}', [BrandVideoController::class, 'destroy'])->name('videos.destroy');

        // شهادات العملاء CRUD
        Route::get('/testimonials', [TestimonialController::class, 'adminIndex'])->name('testimonials.index');
        Route::post('/testimonials', [TestimonialController::class, 'store'])->name('testimonials.store');
        Route::put('/testimonials/{testimonial}', [TestimonialController::class, 'update'])->name('testimonials.update');
        Route::patch('/testimonials/{testimonial}/toggle', [TestimonialController::class, 'toggle'])->name('testimonials.toggle');
        Route::delete('/testimonials/{testimonial}', [TestimonialController::class, 'destroy'])->name('testimonials.destroy');
    });
