<?php

namespace Database\Factories;

use App\Models\Board;
use Illuminate\Database\Eloquent\Factories\Factory;

class BoardFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => fake()->randomElement(['Diretoria Executiva', 'Conselho Fiscal', 'Conselho Executivo']),
            'type' => fake()->randomElement(Board::TYPES),
            'description' => fake()->paragraph(),
            'term_start' => now()->startOfYear(),
            'term_end' => now()->addYears(2)->endOfYear(),
            'active' => true,
        ];
    }
}
