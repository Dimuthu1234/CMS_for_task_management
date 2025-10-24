<?php

namespace App\Presentation\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateTaskRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'status' => ['sometimes', 'in:TODO,IN_PROGRESS,CODE_REVIEW,COMPLETED'],
            'priority' => ['sometimes', 'in:LOW,MEDIUM,HIGH'],
            'assigned_to' => ['nullable', 'exists:users,id'],
            'order' => ['sometimes', 'integer'],
            'due_date' => ['nullable', 'date'],
        ];
    }
}
