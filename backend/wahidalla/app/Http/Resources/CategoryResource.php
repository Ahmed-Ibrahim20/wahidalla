<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin \App\Models\Category
 */
final class CategoryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'             => $this->uuid,
            'name'           => [
                'ar' => $this->name_ar,
                'en' => $this->name_en,
            ],
            'slug'           => $this->slug,
            'description'    => $this->when($request->routeIs('categories.show'), fn () => [
                'ar' => $this->description_ar,
                'en' => $this->description_en,
            ]),
            'image_url'      => $this->image_url,
            'level'          => $this->hierarchy_level,
            'products_count' => $this->whenCounted('products'),
            'children'       => CategoryResource::collection($this->whenLoaded('children')),
        ];
    }
}
