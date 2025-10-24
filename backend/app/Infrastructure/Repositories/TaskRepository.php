<?php

namespace App\Infrastructure\Repositories;

use App\Domain\Repositories\TaskRepositoryInterface;
use App\Models\Task;
use Illuminate\Database\Eloquent\Collection;

class TaskRepository implements TaskRepositoryInterface
{
    public function all(): Collection
    {
        return Task::with(['assignedUser', 'creator'])
            ->orderBy('order')
            ->get();
    }

    public function find(int $id): ?Task
    {
        return Task::with(['assignedUser', 'creator'])->find($id);
    }

    public function create(array $data): Task
    {
        return Task::create($data);
    }

    public function update(int $id, array $data): Task
    {
        $task = Task::findOrFail($id);
        $task->update($data);
        return $task->fresh(['assignedUser', 'creator']);
    }

    public function delete(int $id): bool
    {
        $task = Task::findOrFail($id);
        return $task->delete();
    }

    public function getByStatus(string $status): Collection
    {
        return Task::with(['assignedUser', 'creator'])
            ->where('status', $status)
            ->orderBy('order')
            ->get();
    }

    public function updateStatus(int $id, string $status): Task
    {
        $task = Task::findOrFail($id);
        $task->update(['status' => $status]);
        return $task->fresh(['assignedUser', 'creator']);
    }

    public function updateOrder(int $id, int $order): Task
    {
        $task = Task::findOrFail($id);
        $task->update(['order' => $order]);
        return $task->fresh(['assignedUser', 'creator']);
    }

    public function getTasksByUser(int $userId): Collection
    {
        return Task::with(['assignedUser', 'creator'])
            ->where('assigned_to', $userId)
            ->orderBy('order')
            ->get();
    }
}
