<?php

namespace App\Domain\Repositories;

use App\Models\Task;
use Illuminate\Database\Eloquent\Collection;

interface TaskRepositoryInterface
{
    public function all(): Collection;
    public function find(int $id): ?Task;
    public function create(array $data): Task;
    public function update(int $id, array $data): Task;
    public function delete(int $id): bool;
    public function getByStatus(string $status): Collection;
    public function updateStatus(int $id, string $status): Task;
    public function updateOrder(int $id, int $order): Task;
    public function getTasksByUser(int $userId): Collection;
}
