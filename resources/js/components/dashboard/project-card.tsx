import { CalendarDays, FolderKanban, Pencil, Trash2 } from 'lucide-react';

import type { Project, Task } from '@/hooks/use-projects';

import { TaskCard } from './task-card';

type ProjectCardProps = {
    project: Project;
    taskLoading: boolean;
    getTaskStatus: (task: Task) => Task['status'];
    onEditProject: (project: Project) => void;
    onDeleteProject: (projectId: number) => void;
    onEditTask: (task: Task) => void;
    onDeleteTask: (taskId: number) => void;
    onToggleTaskStatus: (task: Task) => void;
};

export function ProjectCard({
    project,
    taskLoading,
    getTaskStatus,
    onEditProject,
    onDeleteProject,
    onEditTask,
    onDeleteTask,
    onToggleTaskStatus,
}: ProjectCardProps) {
    return (
        <article className="rounded-xl border p-5">
            <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2">
                        <FolderKanban className="h-5 w-5" />
                        <h2 className="text-xl font-semibold">{project.name}</h2>
                    </div>

                    <p className="mt-1 text-sm text-muted-foreground">
                        {project.description || 'Sin descripción'}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
                        <span>Estado: {project.status}</span>

                        <span className="inline-flex items-center gap-1">
                            <CalendarDays className="h-3.5 w-3.5" />
                            Inicio: {project.start_date || 'Sin fecha'}
                        </span>

                        <span>
                            Límite: {project.due_date || 'Sin fecha'}
                        </span>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => onEditProject(project)}
                        className="inline-flex items-center gap-1 rounded-md border px-3 py-1 text-sm"
                    >
                        <Pencil className="h-4 w-4" />
                        Editar
                    </button>

                    <button
                        type="button"
                        onClick={() => onDeleteProject(project.id)}
                        className="inline-flex items-center gap-1 rounded-md border px-3 py-1 text-sm text-red-600"
                    >
                        <Trash2 className="h-4 w-4" />
                        Eliminar
                    </button>
                </div>
            </div>

            <div className="space-y-3">
                {project.tasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        status={getTaskStatus(task)}
                        loading={taskLoading}
                        onToggleStatus={onToggleTaskStatus}
                        onEdit={onEditTask}
                        onDelete={onDeleteTask}
                    />
                ))}

                {project.tasks.length === 0 && (
                    <p className="text-sm text-muted-foreground">
                        Este proyecto aún no tiene tareas.
                    </p>
                )}
            </div>
        </article>
    );
}