<?php

namespace App\Application\Services;

use App\Domain\Repositories\TaskRepositoryInterface;
use App\Models\Task;
use Illuminate\Database\Eloquent\Collection;

class TaskService
{
    protected TaskRepositoryInterface $taskRepository;

    public function __construct(TaskRepositoryInterface $taskRepository)
    {
        $this->taskRepository = $taskRepository;
    }

    public function getAllTasks(): Collection
    {
        return $this->taskRepository->all();
    }

    public function getTask(int $id): ?Task
    {
        return $this->taskRepository->find($id);
    }

    public function createTask(array $data): Task
    {
        return $this->taskRepository->create($data);
    }

    public function updateTask(int $id, array $data): Task
    {
        return $this->taskRepository->update($id, $data);
    }

    public function deleteTask(int $id): bool
    {
        return $this->taskRepository->delete($id);
    }

    public function getTasksByStatus(string $status): Collection
    {
        return $this->taskRepository->getByStatus($status);
    }

    public function updateTaskStatus(int $id, string $status, ?int $order = null): Task
    {
        $task = $this->taskRepository->updateStatus($id, $status);

        if ($order !== null) {
            $task = $this->taskRepository->updateOrder($id, $order);
        }

        return $task;
    }

    public function updateTaskOrder(int $id, int $order): Task
    {
        return $this->taskRepository->updateOrder($id, $order);
    }

    public function getUserTasks(int $userId): Collection
    {
        return $this->taskRepository->getTasksByUser($userId);
    }
}
