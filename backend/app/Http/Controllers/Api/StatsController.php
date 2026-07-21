<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use App\Models\Opportunity;
use App\Models\Project;
use App\Models\Publication;
use App\Models\Service;
use App\Models\TeamMember;
use App\Models\Training;
use Illuminate\Http\JsonResponse;

class StatsController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'years_experience' => 15,
            'projects_completed' => Project::count(),
            'consultants' => TeamMember::count(),
            'countries' => 20,
        ]);
    }

    public function admin(): JsonResponse
    {
        return response()->json([
            'services_count' => Service::count(),
            'projects_count' => Project::count(),
            'publications_count' => Publication::count(),
            'trainings_count' => Training::count(),
            'opportunities_count' => Opportunity::count(),
            'team_count' => TeamMember::count(),
            'unread_contacts' => Contact::where('status', 'unread')->count(),
            'total_contacts' => Contact::count(),
        ]);
    }
}
