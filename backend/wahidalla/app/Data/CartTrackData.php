<?php

declare(strict_types=1);

namespace App\Data;

final readonly class CartTrackData
{
    public function __construct(
        public string $session_id,
        public int $product_id,
        public string $action,
        public ?int $user_id,
        public ?string $utm_source,
        public ?string $utm_medium,
        public ?string $utm_campaign,
        public ?string $referrer,
        public ?string $ip_address,
        public ?string $user_agent,
        public string $device_type,
    ) {}

    /**
     * @param  array<string, mixed>  $validated
     */
    public static function fromRequest(array $validated, ?int $user_id, string $ip, string $ua): self
    {
        return new self(
            session_id:   $validated['session_id'],
            product_id:   (int) $validated['product_id'],
            action:       $validated['action'],
            user_id:      $user_id,
            utm_source:   $validated['utm_source'] ?? null,
            utm_medium:   $validated['utm_medium'] ?? null,
            utm_campaign: $validated['utm_campaign'] ?? null,
            referrer:     $validated['referrer'] ?? null,
            ip_address:   $ip,
            user_agent:   $ua,
            device_type:  $validated['device_type'] ?? 'unknown',
        );
    }
}
