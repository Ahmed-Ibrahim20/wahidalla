<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\PaymentAccountResource;
use App\Models\PaymentAccount;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Validation\Rule;

final class PaymentAccountController extends Controller
{
    /**
     * GET /payment-accounts
     *
     * Public endpoint — returns only active accounts.
     * Grouped by type so the frontend can render per-method UI.
     * Cached 1 hour since these rarely change.
     */
    public function index(): JsonResponse
    {
        $accounts = \Illuminate\Support\Facades\Cache::remember(
            'payment_accounts:active',
            3600,
            fn () => PaymentAccount::query()
                ->select([
                    'id', 'uuid', 'type', 'label', 'account_name',
                    'account_number', 'bank_name', 'instructions_ar',
                    'instructions_en', 'qr_code_url', 'sort_order',
                ])
                ->active()
                ->orderBy('sort_order')
                ->get()
        );

        // Group by payment type for easy frontend rendering
        $grouped = $accounts->groupBy('type')->map(
            fn ($items) => PaymentAccountResource::collection($items)
        );

        return response()->json(['data' => $grouped]);
    }

    // ─── Admin CRUD ────────────────────────────────────────────────────────

    /**
     * GET /admin/payment-accounts
     */
    public function adminIndex(): AnonymousResourceCollection
    {
        $accounts = PaymentAccount::query()
            ->select([
                'id', 'uuid', 'type', 'label', 'account_name', 'account_number',
                'bank_name', 'branch', 'iban', 'instructions_ar', 'instructions_en',
                'qr_code_url', 'is_active', 'sort_order', 'created_at',
            ])
            ->withTrashed()
            ->orderBy('sort_order')
            ->get();

        return PaymentAccountResource::collection($accounts);
    }

    /**
     * POST /admin/payment-accounts
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate($this->rules());

        $account = PaymentAccount::create(array_merge(
            $validated,
            ['created_by' => $request->user()->id]
        ));

        $this->bustCache();

        return (new PaymentAccountResource($account))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * PUT /admin/payment-accounts/{account}
     */
    public function update(Request $request, PaymentAccount $account): PaymentAccountResource
    {
        $validated = $request->validate($this->rules($account));
        $account->update($validated);
        $this->bustCache();

        return new PaymentAccountResource($account->fresh());
    }

    /**
     * PATCH /admin/payment-accounts/{account}/toggle
     * Quick active/inactive toggle without a full update.
     */
    public function toggle(PaymentAccount $account): PaymentAccountResource
    {
        $account->update(['is_active' => ! $account->is_active]);
        $this->bustCache();

        return new PaymentAccountResource($account->fresh());
    }

    /**
     * DELETE /admin/payment-accounts/{account}
     */
    public function destroy(PaymentAccount $account): JsonResponse
    {
        $account->delete();
        $this->bustCache();

        return response()->json(['message' => 'Payment account removed successfully.']);
    }

    // ─── Private Helpers ───────────────────────────────────────────────────

    /**
     * @return array<string, mixed>
     */
    private function rules(?PaymentAccount $account = null): array
    {
        return [
            'type'            => ['required', Rule::in(['bank_transfer', 'vodafone_cash', 'instapay'])],
            'label'           => ['required', 'string', 'max:100'],
            'account_name'    => ['required', 'string', 'max:200'],
            'account_number'  => ['required', 'string', 'max:100'],
            'bank_name'       => ['nullable', 'string', 'max:100'],
            'branch'          => ['nullable', 'string', 'max:100'],
            'iban'            => ['nullable', 'string', 'max:50'],
            'instructions_ar' => ['nullable', 'string', 'max:1000'],
            'instructions_en' => ['nullable', 'string', 'max:1000'],
            'qr_code_url'     => ['nullable', 'url', 'max:500'],
            'is_active'       => ['boolean'],
            'sort_order'      => ['integer', 'min:0', 'max:255'],
        ];
    }

    private function bustCache(): void
    {
        \Illuminate\Support\Facades\Cache::forget('payment_accounts:active');
    }
}
