<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Opportunity;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class OpportunityController extends Controller
{
    public function index(): JsonResponse
    { return response()->json(Opportunity::active()->latest('deadline')->get()); }
    public function show(Opportunity $opportunity): JsonResponse
    { return response()->json($opportunity); }
    public function store(Request $request): JsonResponse
    {
        $d = $request->validate([
            'title'=>'required|string|max:255','slug'=>'required|string|unique:opportunities',
            'description'=>'nullable|string','requirements'=>'nullable|string',
            'type'=>'nullable|in:job,internship,consultancy,partnership',
            'location'=>'nullable|string','deadline'=>'nullable|date','is_active'=>'boolean',
        ]);
        return response()->json(Opportunity::create($d), 201);
    }
    public function update(Request $request, Opportunity $opportunity): JsonResponse
    {
        $d = $request->validate([
            'title'=>'sometimes|string|max:255','slug'=>'sometimes|string|unique:opportunities,slug,'.$opportunity->id,
            'description'=>'nullable|string','requirements'=>'nullable|string',
            'type'=>'nullable|in:job,internship,consultancy,partnership',
            'location'=>'nullable|string','deadline'=>'nullable|date','is_active'=>'boolean',
        ]);
        $opportunity->update($d);
        return response()->json($opportunity);
    }
    public function destroy(Opportunity $opportunity): JsonResponse
    { $opportunity->delete(); return response()->json(['message'=>'Opportunité supprimée.']); }
}
