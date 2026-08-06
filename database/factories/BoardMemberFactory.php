<?php

namespace Database\Factories;

use App\Models\Board;
use Illuminate\Database\Eloquent\Factories\Factory;

class BoardMemberFactory extends Factory
{
    public function definition(): array
    {
        return [
            'board_id' => Board::factory(),
            'name' => fake()->name(),
            'position' => fake()->jobTitle(),
            'biography' => fake()->paragraph(),
            'term_start' => now()->startOfYear(),
            'term_end' => now()->addYears(2)->endOfYear(),
            'email' => fake()->safeEmail(),
            'display_order' => fake()->numberBetween(1, 20),
            'active' => true,
        ];
    }
}
