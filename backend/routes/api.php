<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\PublicationController;
use App\Http\Controllers\Api\TrainingController;
use App\Http\Controllers\Api\OpportunityController;
use App\Http\Controllers\Api\TeamController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\TestimonialController;
use App\Http\Controllers\Api\PartnerController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\StatsController;
use App\Http\Controllers\Api\SettingController;

/*
|--------------------------------------------------------------------------
| API Routes - CESEPD
|--------------------------------------------------------------------------
*/

// Public routes
Route::prefix('v1')->group(function () {

    // ---- Public ----
    Route::get('stats', [StatsController::class, 'index']);
    Route::get('services', [ServiceController::class, 'index']);
    Route::get('services/{service}', [ServiceController::class, 'show']);
    Route::get('publications', [PublicationController::class, 'index']);
    Route::get('publications/{publication}', [PublicationController::class, 'show']);
    Route::get('trainings', [TrainingController::class, 'index']);
    Route::get('trainings/{training}', [TrainingController::class, 'show']);
    Route::get('opportunities', [OpportunityController::class, 'index']);
    Route::get('opportunities/{opportunity}', [OpportunityController::class, 'show']);
    Route::get('team', [TeamController::class, 'index']);
    Route::get('team/{teamMember}', [TeamController::class, 'show']);
    Route::get('projects', [ProjectController::class, 'index']);
    Route::get('projects/{project}', [ProjectController::class, 'show']);
    Route::get('testimonials', [TestimonialController::class, 'index']);
    Route::get('partners', [PartnerController::class, 'index']);
    Route::post('contact', [ContactController::class, 'store']);

    // ---- Auth ----
    Route::post('login', [AuthController::class, 'login']);

    // ---- Protected/Admin ----
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('logout', [AuthController::class, 'logout']);
        Route::get('user', [AuthController::class, 'user']);

        // Dashboard stats
        Route::get('admin/stats', [StatsController::class, 'admin']);

        // CRUD Services
        Route::post('admin/services', [ServiceController::class, 'store']);
        Route::put('admin/services/{service}', [ServiceController::class, 'update']);
        Route::delete('admin/services/{service}', [ServiceController::class, 'destroy']);

        // CRUD Publications
        Route::post('admin/publications', [PublicationController::class, 'store']);
        Route::put('admin/publications/{publication}', [PublicationController::class, 'update']);
        Route::delete('admin/publications/{publication}', [PublicationController::class, 'destroy']);

        // CRUD Trainings
        Route::post('admin/trainings', [TrainingController::class, 'store']);
        Route::put('admin/trainings/{training}', [TrainingController::class, 'update']);
        Route::delete('admin/trainings/{training}', [TrainingController::class, 'destroy']);

        // CRUD Opportunities
        Route::post('admin/opportunities', [OpportunityController::class, 'store']);
        Route::put('admin/opportunities/{opportunity}', [OpportunityController::class, 'update']);
        Route::delete('admin/opportunities/{opportunity}', [OpportunityController::class, 'destroy']);

        // CRUD Team
        Route::post('admin/team', [TeamController::class, 'store']);
        Route::put('admin/team/{teamMember}', [TeamController::class, 'update']);
        Route::delete('admin/team/{teamMember}', [TeamController::class, 'destroy']);

        // CRUD Projects
        Route::post('admin/projects', [ProjectController::class, 'store']);
        Route::put('admin/projects/{project}', [ProjectController::class, 'update']);
        Route::delete('admin/projects/{project}', [ProjectController::class, 'destroy']);

        // CRUD Testimonials
        Route::post('admin/testimonials', [TestimonialController::class, 'store']);
        Route::put('admin/testimonials/{testimonial}', [TestimonialController::class, 'update']);
        Route::delete('admin/testimonials/{testimonial}', [TestimonialController::class, 'destroy']);

        // CRUD Partners
        Route::post('admin/partners', [PartnerController::class, 'store']);
        Route::put('admin/partners/{partner}', [PartnerController::class, 'update']);
        Route::delete('admin/partners/{partner}', [PartnerController::class, 'destroy']);

        // Contacts
        Route::get('admin/contacts', [ContactController::class, 'index']);
        Route::get('admin/contacts/{contact}', [ContactController::class, 'show']);
        Route::delete('admin/contacts/{contact}', [ContactController::class, 'destroy']);

        // Settings
        Route::get('admin/settings', [SettingController::class, 'index']);
        Route::put('admin/settings', [SettingController::class, 'update']);

        // File Upload
        Route::post('upload', [App\Http\Controllers\Api\UploadController::class, 'store']);
    });
});
