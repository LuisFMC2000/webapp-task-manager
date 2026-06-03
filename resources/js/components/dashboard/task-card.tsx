import { CheckCircle2, Pencil, RotateCcw, Trash2 } from 'lucide-react';

import type { Task } from '@/hooks/use-projects';

type TaskCardProps = {
    task: Task;
    status: Task['status'];
    loading: boolean;
    onToggleStatus: (task: Task) => void;
    onEdit: (task: Task) => void;
    onDelete: (taskId: number) => void;
};

export function TaskCard({
    task,
    status,
    loading,
    onToggleStatus,
    onEdit,
    onDelete,
}: TaskCardProps) {
    return (
        <div className="flex items-center justify-between gap-4 rounded-lg border p-3">
            <div>
                <h3 className="font-medium">{task.title}</h3>

                <p className="text-sm text-muted-foreground">
                    {task.description || 'Sin descripción'}
                </p>

                <p className="text-xs text-muted-foreground">
                    Vence: {task.due_date || 'Sin fecha'}
                </p>

                <p className="text-xs font-medium">
                    Estado: {status === 'pending' ? 'Pendiente' : 'Completada'}
                </p>
            </div>

            <div className="flex flex-wrap justify-end gap-2">
                <button
                    type="button"
                    disabled={loading}
                    onClick={() => onToggleStatus(task)}
                    className="inline-flex items-center gap-1 rounded-md border px-3 py-1 text-sm disabled:opacity-50"
                >
                    {status === 'pending' ? (
                        <>
                            <CheckCircle2 className="h-4 w-4" />
                            Completar
                        </>
                    ) : (
                        <>
                            <RotateCcw className="h-4 w-4" />
                            Pendiente
                        </>
                    )}
                </button>

                <button
                    type="button"
                    onClick={() => onEdit(task)}
                    className="inline-flex items-center gap-1 rounded-md border px-3 py-1 text-sm"
                >
                    <Pencil className="h-4 w-4" />
                    Editar
                </button>

                <button
                    type="button"
                    onClick={() => onDelete(task.id)}
                    className="inline-flex items-center gap-1 rounded-md border px-3 py-1 text-sm text-red-600"
                >
                    <Trash2 className="h-4 w-4" />
                    Eliminar
                </button>
            </div>
        </div>
    );
}