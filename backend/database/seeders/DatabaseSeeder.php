<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Routine;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    // Gunakan ini jika kamu ingin mematikan model events saat seeding
    // use WithoutModelEvents; 

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Menyemai data Routine
        Routine::create(['name' => 'Low pH Good Morning Cleanser', 'time_of_day' => 'morning', 'step' => 'Cleanser']);
        Routine::create(['name' => 'Niacinamide 10% + Zinc', 'time_of_day' => 'morning', 'step' => 'Serum']);
        Routine::create(['name' => 'Advanced Snail 96 Mucin', 'time_of_day' => 'night', 'step' => 'Essence']);
        Routine::create(['name' => 'Watermelon Glow Sleeping Mask', 'time_of_day' => 'night', 'step' => 'Moisturizer']);

        // Menyemai data User
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);
    }
}