<?php

namespace Database\Factories;

use App\Models\Publication;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class PublicationFactory extends Factory
{
    public function definition(): array
    {
        $title = fake()->unique()->sentence(6);

        return [
            'title' => $title,
            'slug' => Str::slug($title),
            'subtitle' => fake()->sentence(),
            'excerpt' => fake()->paragraph(),
            'content' => '<p>'.fake()->paragraph().'</p>',
            'author_id' => User::factory(),
            'status' => Publication::STATUS_PUBLISHED,
            'published_at' => now(),
            'seo_title' => $title,
            'meta_description' => fake()->sentence(),
        ];
    }

    public function draft(): static
    {
        return $this->state(fn () => [
            'status' => Publication::STATUS_DRAFT,
            'published_at' => null,
        ]);
    }
}
