import { router } from '@inertiajs/react';
import { useState } from 'react';
import { toast } from 'sonner';

export function useTasks() {
    const [loading, setLoading] = useState(false);

    const createTask = (data: {
        project_id: number;
        title: string;
        description?: string;
        status: string;
        due_date?: string;
    }) => {
        setLoading(true);

        router.post('/tasks', data, {
            preserveScroll: true,
            onSuccess: () => toast.success('Tarea creada correctamente.'),
            onError: () => toast.error('No se pudo crear la tarea.'),
            onFinish: () => setLoading(false),
        });
    };

    const updateTask = (
        taskId: number,
        data: {
            project_id: number;
            title: string;
            description?: string;
            status: string;
            due_date?: string;
        },
    ) => {
        setLoading(true);

        router.put(`/tasks/${taskId}`, data, {
            preserveScroll: true,
            onSuccess: () => toast.success('Tarea actualizada correctamente.'),
            onError: () => toast.error('No se pudo actualizar la tarea.'),
            onFinish: () => setLoading(false),
        });
    };

    const toggleTaskStatus = (taskId: number) => {
        setLoading(true);

        router.patch(
            `/tasks/${taskId}/toggle-status`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => toast.success('Estado actualizado.'),
                onError: () => toast.error('No se pudo actualizar la tarea.'),
                onFinish: () => setLoading(false),
            },
        );
    };

    const deleteTask = (taskId: number) => {
        setLoading(true);

        router.delete(`/tasks/${taskId}`, {
            preserveScroll: true,
            onSuccess: () => toast.success('Tarea eliminada correctamente.'),
            onError: () => toast.error('No se pudo eliminar la tarea.'),
            onFinish: () => setLoading(false),
        });
    };

    return {
        loading,
        createTask,
        updateTask,
        toggleTaskStatus,
        deleteTask,
    };
}