import { FolderPlus, Save } from 'lucide-react';

import type { FormEvent } from 'react';
import type { Project } from '@/hooks/use-projects';

type ProjectFormState = {
    name: string;
    description: string;
    status: string;
    start_date: string;
    due_date: string;
};

type ProjectFormProps = {
    form: ProjectFormState;
    loading: boolean;
    editingProject: Project | null;
    onChange: (form: ProjectFormState) => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
    onCancelEdit: () => void;
};

export function ProjectForm({
    form,
    loading,
    editingProject,
    onChange,
    onSubmit,
    onCancelEdit,
}: ProjectFormProps) {
    return (
        <form onSubmit={onSubmit} className="rounded-xl border p-5">
            <div className="mb-4 flex items-center gap-2">
                {editingProject ? (
                    <Save className="h-5 w-5" />
                ) : (
                    <FolderPlus className="h-5 w-5" />
                )}

                <h2 className="text-xl font-semibold">
                    {editingProject ? 'Editar proyecto' : 'Crear nuevo proyecto'}
                </h2>
            </div>

            <div className="space-y-3">
                <div>
                    <label className="mb-1 block text-sm font-medium">
                        Nombre del proyecto
                    </label>
                    <input
                        className="w-full rounded-md border bg-background px-3 py-2"
                        placeholder="Ej. Portal administrativo"
                        value={form.name}
                        onChange={(event) =>
                            onChange({ ...form, name: event.target.value })
                        }
                        required
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">
                        Descripción del proyecto
                    </label>
                    <textarea
                        className="w-full rounded-md border bg-background px-3 py-2"
                        placeholder="Describe el objetivo del proyecto"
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
                        Estado del proyecto
                    </label>
                    <select
                        className="w-full rounded-md border bg-background px-3 py-2"
                        value={form.status}
                        onChange={(event) =>
                            onChange({ ...form, status: event.target.value })
                        }
                    >
                        <option value="active">Activo</option>
                        <option value="completed">Completado</option>
                        <option value="cancelled">Cancelado</option>
                    </select>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Fecha de inicio
                        </label>
                        <input
                            type="date"
                            className="w-full rounded-md border bg-background px-3 py-2"
                            value={form.start_date}
                            onChange={(event) =>
                                onChange({
                                    ...form,
                                    start_date: event.target.value,
                                })
                            }
                        />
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
                </div>

                <div className="flex gap-2">
                    <button
                        disabled={loading}
                        className="rounded-md bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50"
                    >
                        {loading
                            ? 'Guardando...'
                            : editingProject
                              ? 'Actualizar proyecto'
                              : 'Crear proyecto'}
                    </button>

                    {editingProject && (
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