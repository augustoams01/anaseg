<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class SiteSettingFactory extends Factory
{
    public function definition(): array
    {
        $key = fake()->unique()->words(2, true);

        return [
            'key' => Str::slug($key, '_'),
            'value' => fake()->sentence(),
            'group' => 'general',
        ];
    }
}
