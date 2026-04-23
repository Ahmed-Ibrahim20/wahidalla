<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CategoryResource;
use App\Services\CategoryService;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

final class CategoryController extends Controller
{
    public function __construct(
        private readonly CategoryService $categoryService,
    ) {}

    /**
     * GET /categories
     * Returns full hierarchy tree — cached 2 hours.
     */
    public function index(): AnonymousResourceCollection
    {
        return CategoryResource::collection($this->categoryService->all());
    }
}
