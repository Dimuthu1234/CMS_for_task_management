<?php

namespace App\Presentation\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreTaskRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'status' => ['nullable', 'in:TODO,IN_PROGRESS,CODE_REVIEW,COMPLETED'],
            'priority' => ['nullable', 'in:LOW,MEDIUM,HIGH'],
            'assigned_to' => ['nullable', 'exists:users,id'],
            'order' => ['nullable', 'integer'],
            'due_date' => ['nullable', 'date'],
        ];
    }
}
