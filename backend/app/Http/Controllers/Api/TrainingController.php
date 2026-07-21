<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Training;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TrainingController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Training::active()->latest('start_date')->get());
    }
    public function show(Training $training): JsonResponse
    {
        return response()->json($training);
    }
    public function store(Request $request): JsonResponse
    {
        $v = $request->validate([
            'title'=>'required|string|max:255','slug'=>'required|string|unique:trainings',
            'description'=>'nullable|string','content'=>'nullable|string','category'=>'nullable|string',
            'start_date'=>'nullable|date','end_date'=>'nullable|date','location'=>'nullable|string',
            'max_participants'=>'nullable|integer','price'=>'nullable|numeric',
            'image'=>'nullable|string','is_active'=>'boolean',
        ]);
        return response()->json(Training::create($v), 201);
    }
    public function update(Request $request, Training $training): JsonResponse
    {
        $v = $request->validate([
            'title'=>'sometimes|string|max:255','slug'=>'sometimes|string|unique:trainings,slug,'.$training->id,
            'description'=>'nullable|string','content'=>'nullable|string','category'=>'nullable|string',
            'start_date'=>'nullable|date','end_date'=>'nullable|date','location'=>'nullable|string',
            'max_participants'=>'nullable|integer','price'=>'nullable|numeric',
            'image'=>'nullable|string','is_active'=>'boolean',
        ]);
        $training->update($v);
        return response()->json($training);
    }
    public function destroy(Training $training): JsonResponse
    {
        $training->delete();
        return response()->json(['message'=>'Formation supprimée.']);
    }
}
