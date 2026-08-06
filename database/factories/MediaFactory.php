<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class MediaFactory extends Factory
{
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'file_name' => fake()->uuid().'.jpg',
            'original_name' => fake()->word().'.jpg',
            'disk' => 'public',
            'path' => 'media/'.fake()->uuid().'.jpg',
            'mime_type' => 'image/jpeg',
            'extension' => 'jpg',
            'size' => fake()->numberBetween(10000, 2000000),
            'alt_text' => fake()->sentence(4),
            'caption' => fake()->sentence(),
        ];
    }
}
