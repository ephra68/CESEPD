<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Publication;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicationController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Publication::active()->latest('publication_date')->get());
    }
    public function show(Publication $publication): JsonResponse
    {
        return response()->json($publication);
    }
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|unique:publications',
            'description' => 'nullable|string',
            'content' => 'nullable|string',
            'publication_type' => 'nullable|string',
            'category' => 'nullable|string',
            'publication_date' => 'nullable|date',
            'image' => 'nullable|string',
            'file_path' => 'nullable|string',
            'is_active' => 'boolean',
        ]);
        return response()->json(Publication::create($data), 201);
    }
    public function update(Request $request, Publication $publication): JsonResponse
    {
        $data = $request->validate([
            'title' => 'sometimes|string|max:255',
            'slug' => 'sometimes|string|unique:publications,slug,' . $publication->id,
            'description' => 'nullable|string',
            'content' => 'nullable|string',
            'publication_type' => 'nullable|string',
            'category' => 'nullable|string',
            'publication_date' => 'nullable|date',
            'image' => 'nullable|string',
            'file_path' => 'nullable|string',
            'is_active' => 'boolean',
        ]);
        $publication->update($data);
        return response()->json($publication);
    }
    public function destroy(Publication $publication): JsonResponse
    {
        $publication->delete();
        return response()->json(['message' => 'Publication supprimée.']);
    }
}
