import { Inbox } from 'lucide-react';
import { ReactNode } from 'react';

type Props = {
    title: string;
    description?: string;
    action?: ReactNode;
};

export default function EmptyState({ title, description, action }: Props) {
    return (
        <div className="flex min-h-48 flex-col items-center justify-center rounded-md border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
            <Inbox className="h-10 w-10 text-slate-400" />
            <h3 className="mt-3 text-base font-semibold text-slate-900">{title}</h3>
            {description && <p className="mt-1 max-w-lg text-sm text-slate-600">{description}</p>}
            {action && <div className="mt-5">{action}</div>}
        </div>
    );
}