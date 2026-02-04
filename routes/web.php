<?php
use App\Http\Controllers\ListController;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\DashboardController;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
   Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::get('/lists/{list}/tasks', [TaskController::class, 'byList'])->name('lists.tasks.index');
    Route::resource('lists', ListController::class);




   Route::resource('tasks', TaskController::class)->except(['show', 'edit']);

    // MAIN TASK PAGE (for sidebar)
    Route::get('/tasks', [TaskController::class, 'index'])->name('tasks.index');

    // ✅ TASKS UNDER LIST


});
