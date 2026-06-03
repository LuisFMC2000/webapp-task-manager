<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\TaskController;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    //Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::get('dashboard', [ProjectController::class, 'index'])
        ->name('dashboard');

    Route::resource('projects', ProjectController::class);

    Route::resource('tasks', TaskController::class);

    Route::patch(
        'tasks/{task}/toggle-status',
        [TaskController::class, 'toggleStatus']
    )->name('tasks.toggle-status');
});

require __DIR__.'/settings.php';
