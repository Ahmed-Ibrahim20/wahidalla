<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class CartTrackRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Public endpoint
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'session_id'   => ['required', 'string', 'max:100'],
            'product_id'   => ['required', 'integer', 'exists:products,id'],
            'action'       => ['required', 'in:view,add,remove,checkout_initiated'],
            'utm_source'   => ['nullable', 'string', 'max:100'],
            'utm_medium'   => ['nullable', 'string', 'max:100'],
            'utm_campaign' => ['nullable', 'string', 'max:100'],
            'referrer'     => ['nullable', 'url', 'max:500'],
            'device_type'  => ['nullable', 'in:mobile,tablet,desktop,unknown'],
        ];
    }
}
