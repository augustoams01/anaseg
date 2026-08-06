<?php

namespace App\Http\Requests\Admin;

use App\Models\Affiliation;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateAffiliationStatusRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('update', $this->route('affiliation')) ?? false;
    }

    public function rules(): array
    {
        return [
            'status' => ['required', Rule::in(Affiliation::STATUSES)],
            'review_notes' => ['nullable', 'string', 'max:5000'],
        ];
    }
}
