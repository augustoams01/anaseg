<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class FaqFactory extends Factory
{
    public function definition(): array
    {
        return [
            'question' => fake()->sentence().'?',
            'answer' => fake()->paragraph(),
            'category' => fake()->randomElement(['Institucional', 'Filiação', 'Acesso']),
            'display_order' => fake()->numberBetween(1, 50),
            'active' => true,
        ];
    }
}
