<?php

namespace App\Http\Requests\Admin;

use App\Models\Affiliation;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateMemberRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('users.update') ?? false;
    }

    public function rules(): array
    {
        $affiliation = $this->route('affiliation');
        $currentYear = now()->year;
        $states = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'];
        $howKnownOptions = ['Grupos de WhatsApp', 'Google', 'Instagram', 'Facebook', 'LinkedIn', 'Colegas de trabalho', 'Evento ou reuniao', 'Outro'];
        $userId = $affiliation?->user_id;

        return [
            'category' => ['required', Rule::in(Affiliation::CATEGORIES)],
            'registration_number' => ['required', 'string', 'min:3', 'max:60'],
            'admission_year' => ['required', 'integer', 'min:1970', "max:{$currentYear}"],
            'inss_formation' => ['required', 'string', 'max:180'],

            'nickname' => ['required', 'string', 'alpha_dash:ascii', 'min:3', 'max:40', Rule::unique('users', 'nickname')->ignore($userId)],
            'email' => ['required', 'email:rfc', 'max:160', Rule::unique('users', 'email')->ignore($userId), Rule::unique('affiliations', 'email')->ignore($affiliation?->id)],
            'user_status' => ['required', Rule::in(['active', 'inactive'])],

            'name' => ['required', 'string', 'max:140', 'regex:/\S+\s+\S+/'],
            'birth_date' => ['required', 'date', 'before_or_equal:'.now()->subYears(16)->toDateString()],
            'cpf' => ['required', 'string', 'max:14', Rule::unique('affiliations', 'cpf')->ignore($affiliation?->id), function (string $attribute, mixed $value, \Closure $fail): void {
                if (! $this->validCpf((string) $value)) {
                    $fail('Informe um CPF valido.');
                }
            }],
            'rg' => ['required', 'string', 'max:30', function (string $attribute, mixed $value, \Closure $fail): void {
                if (strlen($this->onlyDigits((string) $value)) < 5) {
                    $fail('Informe um RG valido.');
                }
            }],
            'issuing_agency' => ['required', 'string', 'max:40'],

            'phone' => ['required', 'string', 'max:30', function (string $attribute, mixed $value, \Closure $fail): void {
                if (! $this->validPhone((string) $value, true)) {
                    $fail('Informe um WhatsApp valido com DDD.');
                }
            }],
            'alternate_phone' => ['nullable', 'string', 'max:30', function (string $attribute, mixed $value, \Closure $fail): void {
                if ($value && ! $this->validPhone((string) $value, false)) {
                    $fail('Informe um contato alternativo valido com DDD.');
                }
            }],
            'zip_code' => ['required', 'string', 'max:12', function (string $attribute, mixed $value, \Closure $fail): void {
                if (strlen($this->onlyDigits((string) $value)) !== 8) {
                    $fail('Informe um CEP valido com 8 digitos.');
                }
            }],
            'street' => ['required', 'string', 'max:255'],
            'number' => ['required', 'string', 'max:30'],
            'complement' => ['nullable', 'string', 'max:255'],
            'neighborhood' => ['required', 'string', 'max:120'],
            'city' => ['required', 'string', 'min:2', 'max:120'],
            'state' => ['required', 'string', Rule::in($states)],

            'bio' => ['required', 'string', 'min:20', 'max:5000'],
            'instagram' => ['nullable', 'string', 'max:120', 'regex:/^@?[A-Za-z0-9._]{2,30}$/'],
            'facebook' => ['nullable', 'string', 'max:255', 'regex:/^(https?:\/\/)?(www\.)?facebook\.com\/[A-Za-z0-9.\-_]+\/?$/'],
            'x_profile' => ['nullable', 'string', 'max:120', 'regex:/^@?[A-Za-z0-9_]{2,15}$/'],
            'linkedin' => ['nullable', 'string', 'max:255', 'regex:/^(https?:\/\/)?(www\.)?linkedin\.com\/in\/[A-Za-z0-9\-_]+\/?$/'],
            'how_known' => ['required', 'string', Rule::in($howKnownOptions)],

            'statute_accepted' => ['required', 'boolean'],
            'data_consent_accepted' => ['required', 'boolean'],
            'payroll_discount_authorized' => ['required', 'boolean'],
        ];
    }

    public function attributes(): array
    {
        return [
            'category' => 'categoria',
            'registration_number' => 'matricula',
            'admission_year' => 'ano de admissao no INSS',
            'inss_formation' => 'formacao no INSS',
            'nickname' => 'apelido',
            'email' => 'e-mail pessoal',
            'user_status' => 'status da conta',
            'name' => 'nome completo',
            'birth_date' => 'data de nascimento',
            'cpf' => 'CPF',
            'rg' => 'RG',
            'issuing_agency' => 'orgao expedidor',
            'phone' => 'WhatsApp',
            'alternate_phone' => 'outro contato',
            'zip_code' => 'CEP',
            'street' => 'rua',
            'number' => 'numero',
            'complement' => 'complemento',
            'neighborhood' => 'bairro',
            'city' => 'cidade',
            'state' => 'UF',
            'bio' => 'quem e voce',
            'instagram' => 'Instagram',
            'facebook' => 'Facebook',
            'x_profile' => 'X',
            'linkedin' => 'LinkedIn',
            'how_known' => 'como conheceu a ANASEG',
            'statute_accepted' => 'aceite do estatuto da ANASEG',
            'data_consent_accepted' => 'consentimento de dados',
            'payroll_discount_authorized' => 'autorizacao de desconto em folha',
        ];
    }

    private function onlyDigits(string $value): string
    {
        return preg_replace('/\D+/', '', $value) ?? '';
    }

    private function validPhone(string $value, bool $mobilePreferred): bool
    {
        $digits = $this->onlyDigits($value);

        if ($mobilePreferred) {
            return strlen($digits) === 11 && $digits[2] === '9';
        }

        return strlen($digits) === 10 || (strlen($digits) === 11 && $digits[2] === '9');
    }

    private function validCpf(string $value): bool
    {
        $cpf = $this->onlyDigits($value);

        if (strlen($cpf) !== 11 || preg_match('/^(\d)\1{10}$/', $cpf)) {
            return false;
        }

        $sum = 0;
        for ($index = 0; $index < 9; $index++) {
            $sum += (int) $cpf[$index] * (10 - $index);
        }

        $firstDigit = ($sum * 10) % 11;
        $firstDigit = $firstDigit === 10 ? 0 : $firstDigit;

        if ($firstDigit !== (int) $cpf[9]) {
            return false;
        }

        $sum = 0;
        for ($index = 0; $index < 10; $index++) {
            $sum += (int) $cpf[$index] * (11 - $index);
        }

        $secondDigit = ($sum * 10) % 11;
        $secondDigit = $secondDigit === 10 ? 0 : $secondDigit;

        return $secondDigit === (int) $cpf[10];
    }
}