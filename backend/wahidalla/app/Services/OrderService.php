<?php

declare(strict_types=1);

namespace App\Services;

use App\Data\OrderData;
use App\Models\Order;
use App\Repositories\OrderRepository;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

final class OrderService
{
    public function __construct(
        private readonly OrderRepository $repository,
    ) {}

    /**
     * Execute full checkout — delegates to repository for DB atomicity.
     *
     * @throws \RuntimeException on stock/product issues
     */
    public function checkout(OrderData $data): Order
    {
        return $this->repository->create($data);
    }

    /**
     * Upload and attach a receipt image to an awaiting order.
     * Stores on the configured disk (S3/Cloudinary/local).
     */
    public function uploadReceipt(Order $order, UploadedFile $file): Order
    {
        $disk = config('filesystems.default', 'local');
        $path = $file->store("receipts/orders/{$order->uuid}", $disk);
        $url  = Storage::disk($disk)->url($path);

        return $this->repository->attachReceipt($order, $url, $disk, $path);
    }

    /**
     * Admin: Verify a bank transfer receipt and transition order to processing.
     */
    public function verifyReceipt(Order $order): Order
    {
        abort_if(
            ! in_array($order->status, ['awaiting_receipt'], true),
            422,
            'Order is not in awaiting_receipt status.'
        );

        return $this->repository->verifyReceipt($order);
    }

    /**
     * Admin: Update order status with strict state-machine validation.
     */
    public function updateStatus(Order $order, string $newStatus): Order
    {
        $allowedTransitions = [
            'pending'          => ['awaiting_receipt', 'processing', 'cancelled'],
            'awaiting_receipt' => ['processing', 'cancelled'],
            'processing'       => ['shipping', 'cancelled'],
            'shipping'         => ['delivered'],
            'delivered'        => ['completed', 'refunded'],
            'completed'        => ['refunded'],
        ];

        $current = $order->status;

        abort_unless(
            in_array($newStatus, $allowedTransitions[$current] ?? [], true),
            422,
            "Cannot transition from [{$current}] to [{$newStatus}]."
        );

        return $this->repository->updateStatus($order, $newStatus);
    }
}
