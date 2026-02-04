<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Task;
use App\Models\TaskList;

class DashboardController extends Controller
{
    /**
     * Display a listing of the resource.
     */
public function index()
    {
        $user = auth()->user();

        // 1. Get Lists (This will use 'lists' table as defined in your TaskList model)
        $lists = TaskList::where('user_id', $user->id)->get();

        // 2. Get Tasks (Ensuring we filter by user_id which you recently added to the migration)
        $tasks = Task::where('user_id', $user->id)->get();

        // 3. Calculate Stats
        $stats = [
            'totalLists' => $lists->count(),
            'totalTasks' => $tasks->count(),
            'CompletedTasks' => $tasks->where('is_completed', true)->count(),
            'pendingTasks'=> $tasks->where('is_completed', false)->count(),
        ];

        // 4. Return to Inertia
        return Inertia::render('dashboard', [
            'stats' => $stats,
            'lists' => $lists,
            'recentTasks' => $tasks->take(5), // Sends only the 5 newest tasks
            'flash' => [
                'success' => session('success'),
                'error' => session('error')
            ]
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
