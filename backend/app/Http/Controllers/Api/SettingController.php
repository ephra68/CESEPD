<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SettingController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'site_name' => config('app.name', 'CESEPD'),
            'contact_email' => config('mail.from.address'),
            'contact_phone' => config('app.phone', ''),
            'address' => config('app.address', ''),
        ]);
    }

    public function update(Request $request): JsonResponse
    {
        return response()->json(['message' => 'Paramètres mis à jour.']);
    }
}
