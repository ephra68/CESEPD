<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TeamMember;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TeamController extends Controller
{
    public function index(): JsonResponse
    { return response()->json(TeamMember::active()->ordered()->get()); }
    public function show(TeamMember $teamMember): JsonResponse
    { return response()->json($teamMember); }
    public function store(Request $request): JsonResponse
    {
        $d = $request->validate([
            'first_name'=>'required|string|max:255','last_name'=>'required|string|max:255',
            'position'=>'required|string|max:255','expertise'=>'nullable|string',
            'bio'=>'nullable|string','email'=>'nullable|email','phone'=>'nullable|string',
            'linkedin_url'=>'nullable|url','cv_path'=>'nullable|string','image'=>'nullable|string',
            'order'=>'nullable|integer','is_active'=>'boolean',
        ]);
        return response()->json(TeamMember::create($d), 201);
    }
    public function update(Request $request, TeamMember $teamMember): JsonResponse
    {
        $d = $request->validate([
            'first_name'=>'sometimes|string|max:255','last_name'=>'sometimes|string|max:255',
            'position'=>'sometimes|string|max:255','expertise'=>'nullable|string',
            'bio'=>'nullable|string','email'=>'nullable|email','phone'=>'nullable|string',
            'linkedin_url'=>'nullable|url','cv_path'=>'nullable|string','image'=>'nullable|string',
            'order'=>'nullable|integer','is_active'=>'boolean',
        ]);
        $teamMember->update($d);
        return response()->json($teamMember);
    }
    public function destroy(TeamMember $teamMember): JsonResponse
    { $teamMember->delete(); return response()->json(['message'=>'Membre supprimé.']); }
}
