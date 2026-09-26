<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;


class PostFactory extends Factory
{
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(), 
            'description' => fake()->paragraph(), 
            'user_id'=> fake()->numberBetween(1, 3),
            'created_at' => now(), 
            'updated_at' => now(), 
        ];
    }
}