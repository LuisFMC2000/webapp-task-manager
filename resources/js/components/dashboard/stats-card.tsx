import type { LucideIcon } from 'lucide-react';

type StatsCardProps = {
    title: string;
    value: number;
    icon: LucideIcon;
};

export function StatsCard({ title, value, icon: Icon }: StatsCardProps) {
    return (
        <article className="rounded-xl border p-4">
            <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{title}</p>
                <Icon className="h-5 w-5 text-muted-foreground" />
            </div>

            <h2 className="mt-2 text-3xl font-bold">{value}</h2>
        </article>
    );
}