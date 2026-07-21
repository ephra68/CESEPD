<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Partner;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PartnerController extends Controller
{
    public function index(): JsonResponse
    { return response()->json(Partner::active()->ordered()->get()); }
    public function store(Request $request): JsonResponse
    {
        $d = $request->validate(['name'=>'required|string|max:255','description'=>'nullable|string','website'=>'nullable|url','logo'=>'nullable|string','order'=>'nullable|integer','is_active'=>'boolean']);
        return response()->json(Partner::create($d), 201);
    }
    public function update(Request $request, Partner $partner): JsonResponse
    {
        $d = $request->validate(['name'=>'sometimes|string|max:255','description'=>'nullable|string','website'=>'nullable|url','logo'=>'nullable|string','order'=>'nullable|integer','is_active'=>'boolean']);
        $partner->update($d);
        return response()->json($partner);
    }
    public function destroy(Partner $partner): JsonResponse
    { $partner->delete(); return response()->json(['message'=>'Partenaire supprimé.']); }
}
