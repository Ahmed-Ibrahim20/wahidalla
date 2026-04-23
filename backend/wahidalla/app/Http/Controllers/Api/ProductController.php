<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Data\ProductData;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProductRequest;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use App\Services\ProductService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

/**
 * Thin controller — zero business logic here.
 * Delegates everything to ProductService.
 */
final class ProductController extends Controller
{
    public function __construct(
        private readonly ProductService $productService,
    ) {}

    /**
     * GET /products
     * Public product listing with filters and Redis caching.
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $filters = $request->only([
            'category_slug', 'limited', 'min_price', 'max_price', 'in_stock',
        ]);

        $products = $this->productService->listForPublic(
            $filters,
            perPage: (int) $request->get('per_page', 16),
        );

        return ProductResource::collection($products);
    }

    /**
     * GET /products/{slug}
     * Public single product with all media, specs, and SEO meta.
     */
    public function show(string $slug): ProductResource|JsonResponse
    {
        $product = $this->productService->getBySlug($slug);

        if ($product === null) {
            return response()->json(['message' => 'Product not found.'], 404);
        }

        return new ProductResource($product);
    }

    // ─── Admin Endpoints ───────────────────────────────────────────────────

    /**
     * GET /admin/products
     */
    public function adminIndex(Request $request): AnonymousResourceCollection
    {
        $filters  = $request->only(['search', 'category_id', 'is_active', 'with_trashed']);
        $products = $this->productService->listForAdmin($filters, (int) $request->get('per_page', 25));

        return ProductResource::collection($products);
    }

    /**
     * POST /admin/products
     */
    public function store(StoreProductRequest $request): JsonResponse
    {
        $dto     = ProductData::fromRequest($request->validated());
        $product = $this->productService->create($dto);

        return (new ProductResource($product))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * PUT /admin/products/{product}
     */
    public function update(StoreProductRequest $request, Product $product): ProductResource
    {
        $dto     = ProductData::fromRequest($request->validated());
        $updated = $this->productService->update($product, $dto);

        return new ProductResource($updated);
    }

    /**
     * DELETE /admin/products/{product}
     */
    public function destroy(Product $product): JsonResponse
    {
        $this->productService->delete($product);

        return response()->json(['message' => 'Product deleted successfully.']);
    }
}
