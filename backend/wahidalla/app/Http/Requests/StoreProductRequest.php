<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->tokenCan('admin') ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $productId = $this->route('product')?->id;

        return [
            'name_ar'            => ['required', 'string', 'min:2', 'max:255'],
            'name_en'            => ['required', 'string', 'min:2', 'max:255'],
            'slug'               => ["required", 'string', 'max:255', "unique:products,slug,{$productId}"],
            'description_ar'     => ['nullable', 'string', 'max:5000'],
            'description_en'     => ['nullable', 'string', 'max:5000'],
            'sku'                => ["required", 'string', 'max:100', "unique:products,sku,{$productId}"],
            'category_id'        => ['required', 'integer', 'exists:categories,id'],
            'base_price'         => ['required', 'numeric', 'min:0'],
            'sale_price'         => ['nullable', 'numeric', 'min:0', 'lt:base_price'],
            'cost_price'         => ['required', 'numeric', 'min:0'],
            'stock_qty'          => ['required', 'integer', 'min:0'],
            'is_limited_edition' => ['boolean'],
            'is_active'          => ['boolean'],
            'meta'               => ['nullable', 'array'],
            'meta.title'         => ['nullable', 'string', 'max:70'],
            'meta.description'   => ['nullable', 'string', 'max:160'],
            'specifications'     => ['nullable', 'array'],
            'sort_order'         => ['integer', 'min:0'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'sale_price.lt' => 'Sale price must be less than the base price.',
        ];
    }
}
