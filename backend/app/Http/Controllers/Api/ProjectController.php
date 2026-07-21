<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function index(): JsonResponse
    { return response()->json(Project::active()->latest()->get()); }
    public function show(Project $project): JsonResponse
    { return response()->json($project); }
    public function store(Request $request): JsonResponse
    {
        $d = $request->validate([
            'title'=>'required|string|max:255','slug'=>'required|string|unique:projects',
            'description'=>'nullable|string','content'=>'nullable|string','category'=>'nullable|string',
            'status'=>'nullable|string','location'=>'nullable|string','client'=>'nullable|string',
            'start_date'=>'nullable|date','end_date'=>'nullable|date','image'=>'nullable|string',
            'gallery'=>'nullable|array','is_active'=>'boolean',
        ]);
        return response()->json(Project::create($d), 201);
    }
    public function update(Request $request, Project $project): JsonResponse
    {
        $d = $request->validate([
            'title'=>'sometimes|string|max:255','slug'=>'sometimes|string|unique:projects,slug,'.$project->id,
            'description'=>'nullable|string','content'=>'nullable|string','category'=>'nullable|string',
            'status'=>'nullable|string','location'=>'nullable|string','client'=>'nullable|string',
            'start_date'=>'nullable|date','end_date'=>'nullable|date','image'=>'nullable|string',
            'gallery'=>'nullable|array','is_active'=>'boolean',
        ]);
        $project->update($d);
        return response()->json($project);
    }
    public function destroy(Project $project): JsonResponse
    { $project->delete(); return response()->json(['message'=>'Projet supprimé.']); }
}
