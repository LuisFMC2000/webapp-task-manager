<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Project;
use App\Models\Task;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory(5)
            ->create()
            ->each(function (User $user) {

                Project::factory(2)
                    ->create([
                        'user_id' => $user->id,
                    ])
                    ->each(function (Project $project) use ($user) {

                        Task::factory(2)
                            ->create([
                                'project_id' => $project->id,
                                'user_id' => $user->id,
                            ]);
                    });
            });
    }
}
