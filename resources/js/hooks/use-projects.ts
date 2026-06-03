import { router } from '@inertiajs/react';
import { useState } from 'react';
import { toast } from 'sonner';

export type Task = {
    id: number;
    project_id: number;
    user_id: number;
    title: string;
    description: string | null;
    status: 'pending' | 'completed';
    due_date: string | null;
};

export type Project = {
    id: number;
    user_id: number;
    name: string;
    description: string | null;
    status: 'active' | 'completed' | 'cancelled';
    start_date: string | null;
    due_date: string | null;
    tasks: Task[];
};

export function useProjects() {
    const [loading, setLoading] = useState(false);

    const createProject = (data: {
        name: string;
        description?: string;
        status: string;
        start_date?: string;
        due_date?: string;
    }) => {
        setLoading(true);

        router.post('/projects', data, {
            preserveScroll: true,
            onSuccess: () => toast.success('Proyecto creado correctamente.'),
            onError: () => toast.error('No se pudo crear el proyecto.'),
            onFinish: () => setLoading(false),
        });
    };

    const updateProject = (
        projectId: number,
        data: {
            name: string;
            description?: string;
            status: string;
            start_date?: string;
            due_date?: string;
        },
    ) => {
        setLoading(true);

        router.put(`/projects/${projectId}`, data, {
            preserveScroll: true,
            onSuccess: () => toast.success('Proyecto actualizado correctamente.'),
            onError: () => toast.error('No se pudo actualizar el proyecto.'),
            onFinish: () => setLoading(false),
        });
    };

    const deleteProject = (projectId: number) => {
        setLoading(true);

        router.delete(`/projects/${projectId}`, {
            preserveScroll: true,
            onSuccess: () => toast.success('Proyecto eliminado correctamente.'),
            onError: () => toast.error('No se pudo eliminar el proyecto.'),
            onFinish: () => setLoading(false),
        });
    };

    return {
        loading,
        createProject,
        updateProject,
        deleteProject,
    };
}