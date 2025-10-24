<?php

namespace App\Presentation\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateTaskStatusRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'status' => ['required', 'in:TODO,IN_PROGRESS,CODE_REVIEW,COMPLETED'],
            'order' => ['nullable', 'integer'],
        ];
    }
}
