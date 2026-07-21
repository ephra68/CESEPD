<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Contact;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function index(): JsonResponse
    { return response()->json(Contact::latest()->paginate(20)); }
    public function show(Contact $contact): JsonResponse
    { $contact->update(['status'=>'read']); return response()->json($contact); }
    public function store(Request $request): JsonResponse
    {
        $d = $request->validate(['name'=>'required|string|max:255','email'=>'required|email|max:255','phone'=>'nullable|string|max:50','service'=>'nullable|string|max:255','subject'=>'required|string|max:255','message'=>'required|string']);
        $c = Contact::create($d);
        return response()->json(['message'=>'Message envoyé avec succès.','id'=>$c->id],201);
    }
    public function destroy(Contact $contact): JsonResponse
    { $contact->delete(); return response()->json(['message'=>'Message supprimé.']); }
}
