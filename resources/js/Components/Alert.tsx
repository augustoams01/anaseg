import { AlertTriangle, CheckCircle2 } from 'lucide-react';

type Props = {
    type?: 'success' | 'error';
    message?: string;
};

export default function Alert({ type = 'success', message }: Props) {
    if (!message) return null;

    const isSuccess = type === 'success';

    return (
        <div className={`mb-5 flex items-start gap-3 rounded-md border px-4 py-3 text-sm ${isSuccess ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-red-200 bg-red-50 text-red-900'}`} role="status">
            {isSuccess ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" /> : <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />}
            <p>{message}</p>
        </div>
    );
}