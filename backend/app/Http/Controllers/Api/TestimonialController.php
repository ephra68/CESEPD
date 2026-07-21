<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TestimonialController extends Controller
{
    public function index(): JsonResponse
    { return response()->json(Testimonial::active()->ordered()->get()); }
    public function store(Request $request): JsonResponse
    {
        $d = $request->validate(['name'=>'required|string|max:255','position'=>'nullable|string|max:255','organization'=>'nullable|string|max:255','content'=>'required|string','image'=>'nullable|string','order'=>'nullable|integer','is_active'=>'boolean']);
        return response()->json(Testimonial::create($d), 201);
    }
    public function update(Request $request, Testimonial $testimonial): JsonResponse
    {
        $d = $request->validate(['name'=>'sometimes|string|max:255','position'=>'nullable|string|max:255','organization'=>'nullable|string|max:255','content'=>'sometimes|string','image'=>'nullable|string','order'=>'nullable|integer','is_active'=>'boolean']);
        $testimonial->update($d);
        return response()->json($testimonial);
    }
    public function destroy(Testimonial $testimonial): JsonResponse
    { $testimonial->delete(); return response()->json(['message'=>'Témoignage supprimé.']); }
}
