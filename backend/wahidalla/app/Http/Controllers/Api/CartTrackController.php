<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Data\CartTrackData;
use App\Http\Controllers\Controller;
use App\Http\Requests\CartTrackRequest;
use App\Models\CartTracking;
use Illuminate\Http\JsonResponse;

final class CartTrackController extends Controller
{
    /**
     * POST /cart/track
     * High-volume anonymous event tracking.
     * Responds immediately with 202 Accepted.
     */
    public function store(CartTrackRequest $request): JsonResponse
    {
        $dto = CartTrackData::fromRequest(
            validated: $request->validated(),
            user_id:   $request->user()?->id,
            ip:        $request->ip() ?? '',
            ua:        $request->userAgent() ?? '',
        );

        // Async-ready: fire-and-forget insert (could dispatch a queued job instead)
        CartTracking::create([
            'session_id'   => $dto->session_id,
            'user_id'      => $dto->user_id,
            'product_id'   => $dto->product_id,
            'action'       => $dto->action,
            'utm_source'   => $dto->utm_source,
            'utm_medium'   => $dto->utm_medium,
            'utm_campaign' => $dto->utm_campaign,
            'referrer'     => $dto->referrer,
            'ip_address'   => $dto->ip_address,
            'user_agent'   => $dto->user_agent,
            'device_type'  => $dto->device_type,
        ]);

        return response()->json(['tracked' => true], 202);
    }
}
