import { Head, Link, usePage } from '@inertiajs/react';
import { CheckCircle2, FolderKanban, LayoutDashboard, ListTodo } from 'lucide-react';

import { dashboard, login } from '@/routes';

type PageProps = {
    auth: {
        user?: unknown;
    };
};

export default function Welcome() {
    const { auth } = usePage<PageProps>().props;

    return (
        <>
            <Head title="Task Manager" />

            <main className="min-h-screen bg-background text-foreground">
                <section className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-8">
                    <header className="flex items-center justify-between">
                        <div className="flex items-center gap-2"></div>

                        <nav>
                            {auth.user ? (
                                <Link
                                    href={dashboard()}
                                    className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                                >
                                    <LayoutDashboard className="h-4 w-4" />
                                    Dashboard
                                </Link>
                            ) : (
                                <Link
                                    href={login()}
                                    className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                                >
                                    Iniciar sesión
                                </Link>
                            )}
                        </nav>
                    </header>

                    <section className="grid flex-1 items-center gap-10 py-16 lg:grid-cols-2">
                        <div>
                            <span className="inline-flex rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground">
                                Prueba Técnica Web Developer
                            </span>

                            <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
                                Gestión de proyectos y tareas en una interfaz dinámica.
                            </h1>

                            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
                                WebApp desarrollada con Laravel 13, React, TypeScript e
                                Inertia.js para administrar proyectos, tareas y estados.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                {auth.user ? (
                                    <Link
                                        href={dashboard()}
                                        className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                                    >
                                        <LayoutDashboard className="h-4 w-4" />
                                        Ir al dashboard
                                    </Link>
                                ) : (
                                    <Link
                                        href={login()}
                                        className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                                    >
                                        Iniciar sesión
                                    </Link>
                                )}
                            </div>
                        </div>

                        <div className="rounded-3xl border bg-card p-6 shadow-sm">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                    <ListTodo className="h-6 w-6" />
                                </div>

                                <div>
                                    <h2 className="text-xl font-semibold">
                                        Funcionalidades principales
                                    </h2>
                                    <p className="text-sm text-muted-foreground">
                                        Flujo completo para proyectos y tareas.
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <FeatureItem text="Crear, editar y eliminar proyectos." />
                                <FeatureItem text="Registrar tareas asociadas a proyectos." />
                                <FeatureItem text="Cambiar tareas de pendiente a completada." />
                                <FeatureItem text="Interfaz dinámica sin recarga completa." />
                                <FeatureItem text="Autorización mediante Policies." />
                                <FeatureItem text="Validación con Form Requests." />
                            </div>
                        </div>
                    </section>
                </section>
            </main>
        </>
    );
}

function FeatureItem({ text }: { text: string }) {
    return (
        <div className="flex items-center gap-3 rounded-xl border bg-background p-3">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            <p className="text-sm">{text}</p>
        </div>
    );
}