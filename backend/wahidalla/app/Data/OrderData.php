<?php

declare(strict_types=1);

namespace App\Data;

/**
 * Data Transfer Object for creating an Order.
 */
final readonly class OrderData
{
    /**
     * @param  array<int, array{product_uuid: string, qty: int}>  $items
     * @param  array<string, string>|null  $utm_data
     */
    public function __construct(
        public string $customer_name,
        public string $customer_phone,
        public ?string $customer_email,
        public ?string $governorate,
        public ?string $city,
        public ?string $address_details,
        public string $payment_method,
        public array $items,
        public ?string $utm_source,
        public ?string $utm_medium,
        public ?string $utm_campaign,
        public ?array $utm_data,
        public ?string $notes,
    ) {}

    /**
     * @param  array<string, mixed>  $validated
     */
    public static function fromRequest(array $validated): self
    {
        return new self(
            customer_name:   $validated['customer_name'],
            customer_phone:  $validated['customer_phone'],
            customer_email:  $validated['customer_email'] ?? null,
            governorate:     $validated['governorate'] ?? null,
            city:            $validated['city'] ?? null,
            address_details: $validated['address_details'] ?? null,
            payment_method:  $validated['payment_method'],
            items:           $validated['items'],
            utm_source:      $validated['utm_source'] ?? null,
            utm_medium:      $validated['utm_medium'] ?? null,
            utm_campaign:    $validated['utm_campaign'] ?? null,
            utm_data:        $validated['utm_data'] ?? null,
            notes:           $validated['notes'] ?? null,
        );
    }
}
