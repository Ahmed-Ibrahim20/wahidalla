<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BrandVideo;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

final class BrandVideoController extends Controller
{
    /**
     * GET /videos
     * Public — فيديوهات مكتبة الفيديوهات مرتبة: featured أول، ثم sort_order
     * Cached ساعتين لأنها نادراً بتتغير
     */
    public function index(): JsonResponse
    {
        $videos = Cache::remember('brand_videos:active', 7200, function () {
            return BrandVideo::query()
                ->select([
                    'uuid', 'title_ar', 'title_en',
                    'thumbnail_url', 'poster_url', 'video_url',
                    'duration', 'views_count', 'is_featured', 'sort_order',
                ])
                ->active()
                ->ordered()
                ->get();
        });

        return response()->json(['data' => $videos]);
    }

    // ─── Admin CRUD ────────────────────────────────────────────────────────

    /** GET /admin/videos */
    public function adminIndex(): JsonResponse
    {
        $videos = BrandVideo::query()
            ->withTrashed()
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->get();

        return response()->json(['data' => $videos]);
    }

    /** POST /admin/videos */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'title_ar'       => ['required', 'string', 'max:200'],
            'title_en'       => ['nullable', 'string', 'max:200'],
            'description_ar' => ['nullable', 'string', 'max:1000'],
            'description_en' => ['nullable', 'string', 'max:1000'],
            'video_url'      => ['required', 'url', 'max:500'],
            'thumbnail_url'  => ['required', 'url', 'max:500'],
            'poster_url'     => ['nullable', 'url', 'max:500'],
            'duration'       => ['nullable', 'string', 'max:10'],
            'views_count'    => ['integer', 'min:0'],
            'is_featured'    => ['boolean'],
            'is_active'      => ['boolean'],
            'sort_order'     => ['integer', 'min:0'],
        ]);

        $video = BrandVideo::create(array_merge($data, ['created_by' => $request->user()->id]));
        $this->bustCache();

        return response()->json(['data' => $video], 201);
    }

    /** PUT /admin/videos/{video} */
    public function update(Request $request, BrandVideo $video): JsonResponse
    {
        $data = $request->validate([
            'title_ar'       => ['sometimes', 'string', 'max:200'],
            'title_en'       => ['nullable', 'string', 'max:200'],
            'description_ar' => ['nullable', 'string', 'max:1000'],
            'video_url'      => ['sometimes', 'url', 'max:500'],
            'thumbnail_url'  => ['sometimes', 'url', 'max:500'],
            'poster_url'     => ['nullable', 'url', 'max:500'],
            'duration'       => ['nullable', 'string', 'max:10'],
            'views_count'    => ['integer', 'min:0'],
            'is_featured'    => ['boolean'],
            'is_active'      => ['boolean'],
            'sort_order'     => ['integer', 'min:0'],
        ]);

        $video->update($data);
        $this->bustCache();

        return response()->json(['data' => $video->fresh()]);
    }

    /** DELETE /admin/videos/{video} */
    public function destroy(BrandVideo $video): JsonResponse
    {
        $video->delete();
        $this->bustCache();

        return response()->json(['message' => 'Video removed.']);
    }

    private function bustCache(): void
    {
        Cache::forget('brand_videos:active');
    }
}
