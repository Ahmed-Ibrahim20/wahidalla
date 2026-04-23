<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin \App\Models\ProductMedia
 */
final class ProductMediaResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->uuid,
            'type'        => $this->type,              // image | video
            'url'         => $this->url,
            'webp_url'    => $this->webp_url,
            'avif_url'    => $this->avif_url,
            'poster_url'  => $this->poster_url,        // thumbnail للفيديو
            'alt_text'    => $this->alt_text,
            'dimensions'  => [
                'width'  => $this->width,
                'height' => $this->height,
            ],
            'is_primary'  => $this->is_primary,        // الصورة الرئيسية؟
            'sort_order'  => $this->sort_order,
        ];
    }
}
