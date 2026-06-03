import { Head } from '@inertiajs/react';
import { CheckCircle2, ClipboardList, FolderKanban } from 'lucide-react';
import { useState } from 'react';

import type { FormEvent } from 'react';
import type { Project, Task } from '@/hooks/use-projects';

import { ProjectCard } from '@/components/dashboard/project-card';
import { ProjectForm } from '@/components/dashboard/project-form';
import { StatsCard } from '@/components/dashboard/stats-card';
import { TaskForm } from '@/components/dashboard/task-form';
import { useProjects } from '@/hooks/use-projects';
import { useTasks } from '@/hooks/use-task';

type DashboardProps = {
    auth: {
        user: {
            id: number;
        };
    };
    projects: Project[];
};

type TaskStatus = Task['status'];

const emptyProjectForm = {
    name: '',
    description: '',
    status: 'active',
    start_date: '',
    due_date: '',
};

const emptyTaskForm = {
    project_id: '',
    title: '',
    description: '',
    status: 'pending',
    due_date: '',
};

export default function Dashboard({ auth, projects }: DashboardProps) {
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    const [taskStatusOverrides, setTaskStatusOverrides] = useState<
        Record<number, TaskStatus>
    >({});

    const [deletedProjectIds, setDeletedProjectIds] = useState<number[]>([]);
    const [deletedTaskIds, setDeletedTaskIds] = useState<number[]>([]);

    const [projectForm, setProjectForm] = useState(emptyProjectForm);
    const [taskForm, setTaskForm] = useState(emptyTaskForm);

    const {
        loading: projectLoading,
        createProject,
        updateProject,
        deleteProject,
    } = useProjects();

    const {
        loading: taskLoading,
        createTask,
        updateTask,
        toggleTaskStatus,
        deleteTask,
    } = useTasks();

    const visibleProjects = projects
        .filter((project) => !deletedProjectIds.includes(project.id))
        .map((project) => ({
            ...project,
            tasks: project.tasks.filter((task) => !deletedTaskIds.includes(task.id)),
        }));

    const getTaskStatus = (task: Task): TaskStatus => {
        return taskStatusOverrides[task.id] ?? task.status;
    };

    const resetProjectForm = () => {
        setEditingProject(null);
        setProjectForm(emptyProjectForm);
    };

    const resetTaskForm = () => {
        setEditingTask(null);
        setTaskForm(emptyTaskForm);
    };

    const handleSubmitProject = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (editingProject) {
            updateProject(editingProject.id, projectForm);
            resetProjectForm();

            return;
        }

        createProject(projectForm);
        resetProjectForm();
    };

    const handleSubmitTask = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const payload = {
            project_id: Number(taskForm.project_id),
            user_id: auth.user.id,
            title: taskForm.title,
            description: taskForm.description,
            status: taskForm.status,
            due_date: taskForm.due_date,
        };

        if (editingTask) {
            updateTask(editingTask.id, payload);
            resetTaskForm();

            return;
        }

        createTask(payload);
        resetTaskForm();
    };

    const handleEditProject = (project: Project) => {
        setEditingProject(project);

        setProjectForm({
            name: project.name,
            description: project.description ?? '',
            status: project.status,
            start_date: project.start_date ?? '',
            due_date: project.due_date ?? '',
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleEditTask = (task: Task) => {
        setEditingTask(task);

        setTaskForm({
            project_id: String(task.project_id),
            title: task.title,
            description: task.description ?? '',
            status: getTaskStatus(task),
            due_date: task.due_date ?? '',
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDeleteProject = (projectId: number) => {
        setDeletedProjectIds((currentIds) => [...currentIds, projectId]);
        deleteProject(projectId);
    };

    const handleDeleteTask = (taskId: number) => {
        setDeletedTaskIds((currentIds) => [...currentIds, taskId]);
        deleteTask(taskId);
    };

    const handleToggleTaskStatus = (task: Task) => {
        const currentStatus = getTaskStatus(task);

        setTaskStatusOverrides((currentOverrides) => ({
            ...currentOverrides,
            [task.id]: currentStatus === 'pending' ? 'completed' : 'pending',
        }));

        toggleTaskStatus(task.id);
    };

    const totalTasks = visibleProjects.reduce(
        (total, project) => total + project.tasks.length,
        0,
    );

    const completedTasks = visibleProjects.reduce(
        (total, project) =>
            total +
            project.tasks.filter((task) => getTaskStatus(task) === 'completed')
                .length,
        0,
    );

    return (
        <>
            <Head title="Manager Task" />

            <main className="min-h-screen bg-background p-6">
                <section className="mx-auto flex max-w-7xl flex-col gap-6">
                    <header className="text-center">
                        <h1 className="text-3xl font-bold tracking-tight">
                            Gestión de Proyectos
                        </h1>

                        <p className="pt-2 text-lg text-muted-foreground">
                            Administra tus proyectos y tareas de forma dinámica.
                        </p>
                    </header>

                    <section className="grid gap-4 md:grid-cols-3">
                        <StatsCard
                            title="Proyectos"
                            value={visibleProjects.length}
                            icon={FolderKanban}
                        />

                        <StatsCard
                            title="Tareas"
                            value={totalTasks}
                            icon={ClipboardList}
                        />

                        <StatsCard
                            title="Completadas"
                            value={completedTasks}
                            icon={CheckCircle2}
                        />
                    </section>

                    <section className="grid gap-6 lg:grid-cols-2">
                        <ProjectForm
                            form={projectForm}
                            loading={projectLoading}
                            editingProject={editingProject}
                            onChange={setProjectForm}
                            onSubmit={handleSubmitProject}
                            onCancelEdit={resetProjectForm}
                        />

                        <TaskForm
                            form={taskForm}
                            projects={visibleProjects}
                            loading={taskLoading}
                            editingTask={editingTask}
                            onChange={setTaskForm}
                            onSubmit={handleSubmitTask}
                            onCancelEdit={resetTaskForm}
                        />
                    </section>

                    <section className="space-y-4">
                        {visibleProjects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                taskLoading={taskLoading}
                                getTaskStatus={getTaskStatus}
                                onEditProject={handleEditProject}
                                onDeleteProject={handleDeleteProject}
                                onEditTask={handleEditTask}
                                onDeleteTask={handleDeleteTask}
                                onToggleTaskStatus={handleToggleTaskStatus}
                            />
                        ))}

                        {visibleProjects.length === 0 && (
                            <div className="rounded-xl border p-8 text-center text-muted-foreground">
                                No tienes proyectos registrados.
                            </div>
                        )}
                    </section>
                </section>
            </main>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [],
};