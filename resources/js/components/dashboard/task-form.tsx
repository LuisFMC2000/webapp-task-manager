import { ListPlus, Save } from 'lucide-react';

import type { FormEvent } from 'react';
import type { Project, Task } from '@/hooks/use-projects';

type TaskFormState = {
    project_id: string;
    title: string;
    description: string;
    status: string;
    due_date: string;
};

type TaskFormProps = {
    form: TaskFormState;
    projects: Project[];
    loading: boolean;
    editingTask: Task | null;
    onChange: (form: TaskFormState) => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
    onCancelEdit: () => void;
};

export function TaskForm({
    form,
    projects,
    loading,
    editingTask,
    onChange,
    onSubmit,
    onCancelEdit,
}: TaskFormProps) {
    return (
        <form onSubmit={onSubmit} className="rounded-xl border p-5">
            <div className="mb-4 flex items-center gap-2">
                {editingTask ? (
                    <Save className="h-5 w-5" />
                ) : (
                    <ListPlus className="h-5 w-5" />
                )}

                <h2 className="text-xl font-semibold">
                    {editingTask ? 'Editar tarea' : 'Crear nueva tarea'}
                </h2>
            </div>

            <div className="space-y-3">
                <div>
                    <label className="mb-1 block text-sm font-medium">
                        Proyecto relacionado
                    </label>
                    <select
                        className="w-full rounded-md border bg-background px-3 py-2"
                        value={form.project_id}
                        onChange={(event) =>
                            onChange({
                                ...form,
                                project_id: event.target.value,
                            })
                        }
                        required
                    >
                        <option value="">Selecciona un proyecto</option>

                        {projects.map((project) => (
                            <option key={project.id} value={project.id}>
                                {project.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">
                        Título de la tarea
                    </label>
                    <input
                        className="w-full rounded-md border bg-background px-3 py-2"
                        placeholder="Ej. Crear pantalla principal"
                        value={form.title}
                        onChange={(event) =>
                            onChange({ ...form, title: event.target.value })
                        }
                        required
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">
                        Descripción de la tarea
                    </label>
                    <textarea
                        className="w-full rounded-md border bg-background px-3 py-2"
                        placeholder="Describe qué se debe realizar"
                        value={form.description}
                        onChange={(event) =>
                            onChange({
                                ...form,
                                description: event.target.value,
                            })
                        }
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">
                        Estado de la tarea
                    </label>
                    <select
                        className="w-full rounded-md border bg-background px-3 py-2"
                        value={form.status}
                        onChange={(event) =>
                            onChange({ ...form, status: event.target.value })
                        }
                    >
                        <option value="pending">Pendiente</option>
                        <option value="completed">Completada</option>
                    </select>
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">
                        Fecha límite
                    </label>
                    <input
                        type="date"
                        className="w-full rounded-md border bg-background px-3 py-2"
                        value={form.due_date}
                        onChange={(event) =>
                            onChange({
                                ...form,
                                due_date: event.target.value,
                            })
                        }
                    />
                </div>

                <div className="flex gap-2">
                    <button
                        disabled={loading}
                        className="rounded-md bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50"
                    >
                        {loading
                            ? 'Guardando...'
                            : editingTask
                              ? 'Actualizar tarea'
                              : 'Crear tarea'}
                    </button>

                    {editingTask && (
                        <button
                            type="button"
                            onClick={onCancelEdit}
                            className="rounded-md border px-4 py-2"
                        >
                            Cancelar
                        </button>
                    )}
                </div>
            </div>
        </form>
    );
}