<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class StoreOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Public checkout — no auth required
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'customer_name'              => ['required', 'string', 'min:2', 'max:100'],
            'customer_phone'             => ['required', 'string', 'regex:/^(\+?2?01[0125]\d{8})$/'],
            'customer_email'             => ['nullable', 'email', 'max:255'],
            'governorate'                => ['nullable', 'string', 'max:100'],
            'city'                       => ['nullable', 'string', 'max:100'],
            'address_details'            => ['nullable', 'string', 'max:500'],
            'payment_method'             => ['required', 'in:cod,bank_transfer,vodafone_cash,instapay'],
            'notes'                      => ['nullable', 'string', 'max:500'],

            // Cart items
            'items'                      => ['required', 'array', 'min:1', 'max:20'],
            'items.*.product_uuid'       => ['required', 'string', 'uuid'],
            'items.*.qty'                => ['required', 'integer', 'min:1', 'max:99'],
            'items.*.options'            => ['nullable', 'array'],

            // Marketing attribution (optional, captured silently)
            'utm_source'                 => ['nullable', 'string', 'max:100'],
            'utm_medium'                 => ['nullable', 'string', 'max:100'],
            'utm_campaign'               => ['nullable', 'string', 'max:100'],
            'utm_data'                   => ['nullable', 'array'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'customer_phone.regex'     => 'Please enter a valid Egyptian phone number.',
            'items.*.product_uuid.uuid' => 'Invalid product identifier.',
            'payment_method.in'        => 'Payment method must be one of: COD, bank transfer, Vodafone Cash, or InstaPay.',
        ];
    }
}
