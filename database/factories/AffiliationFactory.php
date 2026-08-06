<?php

namespace Database\Factories;

use App\Models\Affiliation;
use Illuminate\Database\Eloquent\Factories\Factory;

class AffiliationFactory extends Factory
{
    public function definition(): array
    {
        return [
            'protocol' => Affiliation::generateProtocol(),
            'category' => Affiliation::CATEGORY_ACTIVE,
            'name' => fake()->name(),
            'cpf' => fake()->unique()->numerify('###.###.###-##'),
            'rg' => fake()->numerify('########'),
            'issuing_agency' => 'SSP',
            'email' => fake()->safeEmail(),
            'phone' => fake()->phoneNumber(),
            'alternate_phone' => fake()->optional()->phoneNumber(),
            'birth_date' => fake()->dateTimeBetween('-70 years', '-20 years')->format('Y-m-d'),
            'registration_number' => fake()->numerify('#######'),
            'admission_year' => fake()->numberBetween(1990, now()->year),
            'inss_formation' => fake()->randomElement(['Serviço Social', 'Direito', 'Administração', 'Ciências Contábeis']),
            'workplace' => 'INSS',
            'zip_code' => fake()->postcode(),
            'street' => fake()->streetName(),
            'number' => fake()->buildingNumber(),
            'complement' => fake()->optional()->secondaryAddress(),
            'neighborhood' => fake()->citySuffix(),
            'state' => fake()->stateAbbr(),
            'city' => fake()->city(),
            'notes' => fake()->paragraph(),
            'bio' => fake()->paragraph(),
            'instagram' => '@'.fake()->userName(),
            'facebook' => 'facebook.com/'.fake()->userName(),
            'x_profile' => '@'.fake()->userName(),
            'linkedin' => 'linkedin.com/in/'.fake()->userName(),
            'how_known' => 'Grupos de WhatsApp',
            'privacy_accepted' => true,
            'statute_accepted' => true,
            'data_consent_accepted' => true,
            'payroll_discount_authorized' => true,
            'status' => Affiliation::STATUS_PENDING,
        ];
    }
}