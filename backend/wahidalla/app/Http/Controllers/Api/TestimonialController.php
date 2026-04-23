<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;

final class TestimonialController extends Controller
{
    /**
     * GET /testimonials
     * Public — شهادات العملاء النشطة مرتبة: featured أول
     * Cached ساعتين
     */
    public function index(): JsonResponse
    {
        $testimonials = Cache::remember('testimonials:active', 7200, function () {
            return Testimonial::query()
                ->select([
                    'uuid', 'customer_name', 'customer_photo_url',
                    'location', 'content_ar', 'content_en',
                    'rating', 'is_featured',
                ])
                ->active()
                ->ordered()
                ->get();
        });

        return response()->json(['data' => $testimonials]);
    }

    // ─── Admin CRUD ────────────────────────────────────────────────────────

    /** GET /admin/testimonials */
    public function adminIndex(): JsonResponse
    {
        $testimonials = Testimonial::query()
            ->with('product:id,uuid,name_ar')
            ->withTrashed()
            ->ordered()
            ->get();

        return response()->json(['data' => $testimonials]);
    }

    /** POST /admin/testimonials */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'customer_name' => ['required', 'string', 'max:150'],
            'customer_photo'=> ['nullable', 'file', 'mimes:jpeg,jpg,png,webp', 'max:2048'],
            'location'      => ['nullable', 'string', 'max:100'],
            'content_ar'    => ['required', 'string', 'max:1000'],
            'content_en'    => ['nullable', 'string', 'max:1000'],
            'rating'        => ['integer', 'min:1', 'max:5'],
            'product_id'    => ['nullable', 'integer', 'exists:products,id'],
            'is_featured'   => ['boolean'],
            'is_active'     => ['boolean'],
            'sort_order'    => ['integer', 'min:0'],
        ]);

        // رفع صورة العميل
        $photoUrl = null;
        $photoPath = null;
        $photoDisk = null;

        if ($request->hasFile('customer_photo')) {
            $disk = config('filesystems.default', 'local');
            $path = $request->file('customer_photo')->store('testimonials/photos', $disk);
            $photoUrl  = Storage::disk($disk)->url($path);
            $photoPath = $path;
            $photoDisk = $disk;
        }

        $testimonial = Testimonial::create(array_merge(
            $data,
            [
                'customer_photo_url'  => $photoUrl,
                'customer_photo_path' => $photoPath,
                'customer_photo_disk' => $photoDisk,
                'verified_by'         => $request->user()->id,
            ]
        ));

        $this->bustCache();

        return response()->json(['data' => $testimonial], 201);
    }

    /** PUT /admin/testimonials/{testimonial} */
    public function update(Request $request, Testimonial $testimonial): JsonResponse
    {
        $data = $request->validate([
            'customer_name' => ['sometimes', 'string', 'max:150'],
            'customer_photo'=> ['nullable', 'file', 'mimes:jpeg,jpg,png,webp', 'max:2048'],
            'location'      => ['nullable', 'string', 'max:100'],
            'content_ar'    => ['sometimes', 'string', 'max:1000'],
            'content_en'    => ['nullable', 'string', 'max:1000'],
            'rating'        => ['integer', 'min:1', 'max:5'],
            'product_id'    => ['nullable', 'integer', 'exists:products,id'],
            'is_featured'   => ['boolean'],
            'is_active'     => ['boolean'],
            'sort_order'    => ['integer', 'min:0'],
        ]);

        // رفع صورة جديدة وحذف القديمة
        if ($request->hasFile('customer_photo')) {
            // حذف الصورة القديمة لو موجودة
            if ($testimonial->customer_photo_path && $testimonial->customer_photo_disk) {
                Storage::disk($testimonial->customer_photo_disk)
                    ->delete($testimonial->customer_photo_path);
            }

            $disk = config('filesystems.default', 'local');
            $path = $request->file('customer_photo')->store('testimonials/photos', $disk);

            $data['customer_photo_url']  = Storage::disk($disk)->url($path);
            $data['customer_photo_path'] = $path;
            $data['customer_photo_disk'] = $disk;
        }

        $testimonial->update($data);
        $this->bustCache();

        return response()->json(['data' => $testimonial->fresh()]);
    }

    /** PATCH /admin/testimonials/{testimonial}/toggle */
    public function toggle(Testimonial $testimonial): JsonResponse
    {
        $testimonial->update(['is_active' => ! $testimonial->is_active]);
        $this->bustCache();

        return response()->json(['data' => $testimonial->fresh()]);
    }

    /** DELETE /admin/testimonials/{testimonial} */
    public function destroy(Testimonial $testimonial): JsonResponse
    {
        // حذف الصورة من التخزين
        if ($testimonial->customer_photo_path && $testimonial->customer_photo_disk) {
            Storage::disk($testimonial->customer_photo_disk)
                ->delete($testimonial->customer_photo_path);
        }

        $testimonial->delete();
        $this->bustCache();

        return response()->json(['message' => 'Testimonial removed.']);
    }

    private function bustCache(): void
    {
        Cache::forget('testimonials:active');
    }
}
