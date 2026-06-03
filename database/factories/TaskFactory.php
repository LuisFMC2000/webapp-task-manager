<?php

namespace Database\Factories;

use App\Models\User;
use App\Models\Project;
use App\Models\Task;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Task>
 */
class TaskFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'project_id' => Project::factory(),

            'user_id' => User::factory(),

            'title' => fake()->randomElement([
                'Configurar base de datos .ENV',
                'Modelar base de datos',
                'Implementar autenticación',
                'Crear dashboard principal',
                'Implementar políticas de acceso',
                'Crear formulario de proyectos',
                'Actualizar estado de tareas',
                'Implementar validaciones',
                'Crear seeders iniciales',
                'Documentar instalación en Readme',
            ]),

            'description' => fake()->randomElement([
                'Configurar correctamente las variables de entorno para la conexión de la base de datos.',
                'Diseñar las 3 tablas y relaciones necesarias para la webapp.',
                'Implementar el sistema de autenticación y control de acceso.',
                'Desarrollar la interfaz principal para la gestión de información.',
                'Crear las políticas necesarias para restringir el acceso a los recursos.',
                'Implementar validaciones tanto en frontend como en backend.',
                'Generar datos de prueba mediante factories y seeders.',
                'Actualizar el estado de las tareas desde la interfaz de usuario.',
                'Documentar el proceso de instalación y ejecución del proyecto.',
                'Realizar pruebas funcionales para validar el correcto funcionamiento.',
            ]),

            'status' => fake()->randomElement([
                'pending',
                'completed'
            ]),

            'due_date' => fake()->dateTimeBetween(
                'now',
                '+30 days'
            )->format('Y-m-d'),
        ];
    }
}
