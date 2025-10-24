<?php

namespace App\Presentation\Controllers;

use App\Application\Services\TaskService;
use App\Http\Controllers\Controller;
use App\Presentation\Requests\StoreTaskRequest;
use App\Presentation\Requests\UpdateTaskRequest;
use App\Presentation\Requests\UpdateTaskStatusRequest;
use App\Presentation\Resources\TaskResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class TaskController extends Controller
{
    protected TaskService $taskService;

    public function __construct(TaskService $taskService)
    {
        $this->taskService = $taskService;
    }

    public function index(): AnonymousResourceCollection
    {
        $tasks = $this->taskService->getAllTasks();
        return TaskResource::collection($tasks);
    }

    public function store(StoreTaskRequest $request): JsonResponse
    {
        $data = $request->validated();
        $data['created_by'] = $request->user()->id;

        $task = $this->taskService->createTask($data);

        return response()->json([
            'message' => 'Task created successfully',
            'task' => new TaskResource($task),
        ], 201);
    }

    public function show(int $id): TaskResource
    {
        $task = $this->taskService->getTask($id);

        if (!$task) {
            abort(404, 'Task not found');
        }

        return new TaskResource($task);
    }

    public function update(UpdateTaskRequest $request, int $id): JsonResponse
    {
        $task = $this->taskService->updateTask($id, $request->validated());

        return response()->json([
            'message' => 'Task updated successfully',
            'task' => new TaskResource($task),
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $this->taskService->deleteTask($id);

        return response()->json([
            'message' => 'Task deleted successfully',
        ]);
    }

    public function updateStatus(UpdateTaskStatusRequest $request, int $id): JsonResponse
    {
        $data = $request->validated();
        $task = $this->taskService->updateTaskStatus(
            $id,
            $data['status'],
            $data['order'] ?? null
        );

        return response()->json([
            'message' => 'Task status updated successfully',
            'task' => new TaskResource($task),
        ]);
    }

    public function getByStatus(string $status): AnonymousResourceCollection
    {
        $tasks = $this->taskService->getTasksByStatus(strtoupper($status));
        return TaskResource::collection($tasks);
    }

    public function myTasks(Request $request): AnonymousResourceCollection
    {
        $tasks = $this->taskService->getUserTasks($request->user()->id);
        return TaskResource::collection($tasks);
    }
}
