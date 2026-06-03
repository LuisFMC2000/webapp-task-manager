<?php

namespace Database\Factories;

use App\Models\User;
use App\Models\Project;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Project>
 */
class ProjectFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),

            'name' => fake()->randomElement([
                'Entrevista',
                'Conexión proyecto web',
                'Investigación Next',
                'Portal de Recursos Humanos',
                'Dashboard Comercial',
            ]),

            'description' => fake()->randomElement([
                'Desarrollo de una aplicación web utilizando Laravel y React.',
                'Análisis y levantamiento de requerimientos para el proyecto.',
                'Implementación de nuevas funcionalidades y mejoras del sistema.',
                'Migración de módulos existentes a una nueva arquitectura.',
                'Diseño e implementación de dashboard para visualización de información.',
            ]),

            'status' => fake()->randomElement([
                'active',
                'completed',
                'cancelled'
            ]),

            'start_date' => fake()->dateTimeBetween(
                '-2 months',
                'now'
            )->format('Y-m-d'),

            'due_date' => fake()->dateTimeBetween(
                'now',
                '+3 months'
            )->format('Y-m-d'),
        ];
    }
}
