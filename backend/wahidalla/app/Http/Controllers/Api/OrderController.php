<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Data\OrderData;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreOrderRequest;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use App\Repositories\OrderRepository;
use App\Services\OrderService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

final class OrderController extends Controller
{
    public function __construct(
        private readonly OrderService    $orderService,
        private readonly OrderRepository $orderRepository,
    ) {}

    /**
     * POST /orders
     * Public checkout endpoint — rate limited.
     */
    public function store(StoreOrderRequest $request): JsonResponse
    {
        $dto = OrderData::fromRequest($request->validated());

        try {
            $order = $this->orderService->checkout($dto);
        } catch (\RuntimeException $e) {
            return response()->json(['message' => $e->getMessage()], 422);
        }

        return (new OrderResource($order->loadMissing('items')))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * POST /orders/{order}/receipt
     * Upload bank transfer receipt — rate limited.
     */
    public function uploadReceipt(Request $request, Order $order): OrderResource|JsonResponse
    {
        $request->validate([
            'receipt' => ['required', 'file', 'mimes:jpeg,jpg,png,pdf,webp', 'max:5120'],
        ]);

        // Ensure only the order owner can upload
        if ($order->customer_phone !== $request->get('customer_phone')) {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }

        abort_if(
            ! in_array($order->status, ['pending', 'awaiting_receipt'], true),
            422,
            'Receipt cannot be uploaded for orders in this status.'
        );

        $updated = $this->orderService->uploadReceipt($order, $request->file('receipt'));

        return new OrderResource($updated);
    }

    // ─── Admin ─────────────────────────────────────────────────────────────

    /**
     * GET /admin/orders
     */
    public function adminIndex(Request $request): AnonymousResourceCollection
    {
        $filters = $request->only(['status', 'payment_method', 'date', 'search']);
        $orders  = $this->orderRepository->listForAdmin($filters, (int) $request->get('per_page', 20));

        return OrderResource::collection($orders);
    }

    /**
     * GET /admin/orders/{order}
     */
    public function adminShow(Order $order): OrderResource
    {
        $order->loadMissing(['items.product']);

        return new OrderResource($order);
    }

    /**
     * PATCH /admin/orders/{order}/status
     */
    public function updateStatus(Request $request, Order $order): OrderResource|JsonResponse
    {
        $request->validate([
            'status' => ['required', 'in:pending,awaiting_receipt,processing,shipping,delivered,completed,cancelled,refunded'],
        ]);

        try {
            $updated = $this->orderService->updateStatus($order, $request->string('status')->value());
        } catch (\Symfony\Component\HttpKernel\Exception\HttpException $e) {
            return response()->json(['message' => $e->getMessage()], $e->getStatusCode());
        }

        return new OrderResource($updated);
    }

    /**
     * POST /admin/orders/{order}/verify-receipt
     * Admin verifies the uploaded bank transfer receipt.
     */
    public function verifyReceipt(Order $order): OrderResource|JsonResponse
    {
        try {
            $updated = $this->orderService->verifyReceipt($order);
        } catch (\Symfony\Component\HttpKernel\Exception\HttpException $e) {
            return response()->json(['message' => $e->getMessage()], $e->getStatusCode());
        }

        return new OrderResource($updated);
    }
}
