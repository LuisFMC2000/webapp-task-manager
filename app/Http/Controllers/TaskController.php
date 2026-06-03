<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\Task;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;


class TaskController extends Controller
{
    public function store(StoreTaskRequest $request): RedirectResponse
    {
        $project = Project::query()
            ->where('user_id', Auth::id())
            ->findOrFail($request->project_id);

        Task::create([
            ...$request->validated(),
            'project_id' => $project->id,
            'user_id' => Auth::id(),
        ]);

        return back();
    }

    public function update(UpdateTaskRequest $request, Task $task): RedirectResponse
    {
        $this->authorize('update', $task);

        $task->update([
            ...$request->validated(),
            'user_id' => Auth::id(),
        ]);

        return back();
    }

    public function destroy(Task $task): RedirectResponse
    {
        $this->authorize('delete', $task);

        $task->delete();

        return back();
    }

    public function toggleStatus(Task $task): RedirectResponse
    {
        $this->authorize('update', $task);

        $task->update([
            'status' => $task->status === 'pending'
                ? 'completed'
                : 'pending',
        ]);

        return back();
    }
}
