<?php

namespace App\Http\Requests\Admin;

use App\Models\ContactMessage;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateContactStatusRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('update', $this->route('contactMessage')) ?? false;
    }

    public function rules(): array
    {
        return [
            'status' => ['required', Rule::in(ContactMessage::STATUSES)],
        ];
    }
}
