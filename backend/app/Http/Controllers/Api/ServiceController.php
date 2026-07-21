<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    public function index(): JsonResponse
    {
        $services = Service::active()->ordered()->get();
        return response()->json($services);
    }

    public function show(Service $service): JsonResponse
    {
        return response()->json($service);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'slug' => 'required|string|unique:services',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'detailed_description' => 'nullable|string',
            'methodology' => 'nullable|array',
            'tools' => 'nullable|array',
            'use_cases' => 'nullable|array',
            'icon' => 'nullable|string|max:50',
            'order' => 'nullable|integer',
            'is_active' => 'boolean',
        ]);

        $service = Service::create($data);
        return response()->json($service, 201);
    }

    public function update(Request $request, Service $service): JsonResponse
    {
        $data = $request->validate([
            'slug' => 'sometimes|string|unique:services,slug,' . $service->id,
            'name' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'detailed_description' => 'nullable|string',
            'methodology' => 'nullable|array',
            'tools' => 'nullable|array',
            'use_cases' => 'nullable|array',
            'icon' => 'nullable|string|max:50',
            'order' => 'nullable|integer',
            'is_active' => 'boolean',
        ]);

        $service->update($data);
        return response()->json($service);
    }

    public function destroy(Service $service): JsonResponse
    {
        $service->delete();
        return response()->json(['message' => 'Service supprimé.']);
    }
}
