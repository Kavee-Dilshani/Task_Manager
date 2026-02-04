<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Task;
use App\Models\TaskList;

class TaskController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');
        $filter = $request->input('filter');

        $tasksQuery = Task::with('list')
            ->whereHas('list', function ($q) {
                $q->where('user_id', auth()->id());
            });

        if ($search) {
            $tasksQuery->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($filter && in_array($filter, ['completed', 'pending'])) {
            $tasksQuery->where('is_completed', $filter === 'completed');
        }

        return Inertia::render('Tasks/index', [
            'tasks' => $tasksQuery->latest()->paginate(10)->withQueryString(),
            'filters' => $request->only(['search', 'filter']),
            'lists' => TaskList::where('user_id', auth()->id())->get(), 
        ]);
    }

    public function byList(TaskList $list, Request $request)
    {
        if ($list->user_id !== auth()->id()) {
            abort(403);
        }

        $search = $request->input('search');
        $filter = $request->input('filter');

        $tasksQuery = Task::where('list_id', $list->id)->with('list');

        if ($search) {
            $tasksQuery->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($filter && in_array($filter, ['completed', 'pending'])) {
            $tasksQuery->where('is_completed', $filter === 'completed');
        }

        return Inertia::render('Tasks/index', [
            'list' => $list,
            'tasks' => $tasksQuery->latest()->paginate(10)->withQueryString(),
            'filters' => $request->only(['search', 'filter']),
            'lists' => TaskList::where('user_id', auth()->id())->get(),
        ]);
    }

    public function store(Request $request)
    {
    $validated = $request->validate([
        'title' => 'required|string|max:255',
        'description' => 'nullable|string',
        'list_id' => 'required|exists:lists,id',
        'is_completed' => 'boolean',
        'due_date' => 'nullable|date', // Added validation for due_date
    ]);

    $validated['user_id'] = auth()->id();
    Task::create($validated);

    return redirect()->back()->with('success', 'Task created successfully');
    }

    public function destroy(Task $task)
    {
        if ($task->list->user_id !== auth()->id()) {
            abort(403);
        }
        $task->delete();
        return redirect()->back()->with('success', 'Task deleted successfully');
    }

    // TaskController.php

    public function update(Request $request, Task $task)
{
    // Ensure the task belongs to the user
    if ($task->list->user_id !== auth()->id()) {
        abort(403);
    }

    $validated = $request->validate([
        'title' => 'required|string|max:255',
        'description' => 'nullable|string',
        'due_date' => 'nullable|date',
        'is_completed' => 'boolean',
        // Validate against the 'lists' table name from your model
        'list_id' => 'required|exists:lists,id', 
    ]);

    $task->update($validated);

    return redirect()->back()->with('success', 'Task updated successfully');
}
}