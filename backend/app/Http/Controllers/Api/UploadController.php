<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class UploadController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'file' => 'required|file|max:10240',
            'type' => 'nullable|string|in:image,document,cv',
        ]);

        $type = $request->input('type', 'document');

        $rules = [
            'image' => 'mimes:jpeg,png,webp,gif|max:5120',
            'document' => 'mimes:pdf,doc,docx|max:10240',
            'cv' => 'mimes:pdf,doc,docx|max:5120',
        ];

        if (isset($rules[$type])) {
            $request->validate(['file' => $rules[$type]]);
        }

        $path = $request->file('file')->store("uploads/{$type}", 'public');

        return response()->json([
            'path' => $path,
            'url' => Storage::url($path),
            'name' => $request->file('file')->getClientOriginalName(),
            'size' => $request->file('file')->getSize(),
        ], 201);
    }
}
