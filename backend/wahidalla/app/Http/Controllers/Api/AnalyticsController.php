<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\AnalyticsService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

final class AnalyticsController extends Controller
{
    public function __construct(
        private readonly AnalyticsService $analyticsService,
    ) {}

    /**
     * GET /admin/analytics
     * Net Profit, Revenue, COGS, OPEX, AOV, Top Products.
     */
    public function summary(Request $request): JsonResponse
    {
        $request->validate([
            'from' => ['required', 'date_format:Y-m-d'],
            'to'   => ['required', 'date_format:Y-m-d', 'after_or_equal:from'],
        ]);

        $data = $this->analyticsService->summary(
            $request->string('from')->value(),
            $request->string('to')->value(),
        );

        return response()->json(['data' => $data]);
    }

    /**
     * GET /admin/analytics/funnel
     * Conversion funnel: Views → Add → Checkout → Orders.
     */
    public function funnel(Request $request): JsonResponse
    {
        $request->validate([
            'from' => ['required', 'date_format:Y-m-d'],
            'to'   => ['required', 'date_format:Y-m-d', 'after_or_equal:from'],
        ]);

        $data = $this->analyticsService->funnel(
            $request->string('from')->value(),
            $request->string('to')->value(),
        );

        return response()->json(['data' => $data]);
    }

    /**
     * GET /admin/analytics/abandoned-carts
     * CRM: Customers who added to cart but never checked out.
     */
    public function abandonedCarts(): JsonResponse
    {
        $data = $this->analyticsService->abandonedCarts();

        return response()->json(['data' => $data]);
    }
}
