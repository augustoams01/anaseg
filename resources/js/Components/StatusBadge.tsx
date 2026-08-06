const labels: Record<string, string> = {
    draft: 'Rascunho',
    review: 'Revisão',
    scheduled: 'Programada',
    published: 'Publicada',
    archived: 'Arquivada',
    new: 'Nova',
    in_progress: 'Em andamento',
    resolved: 'Resolvida',
    pending: 'Pendente',
    under_review: 'Em análise',
    approved: 'Aprovada',
    rejected: 'Rejeitada',
    document_pending: 'Documento pendente',
    cancelled: 'Cancelada',
};

const colors: Record<string, string> = {
    published: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    approved: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    archived: 'bg-slate-100 text-slate-700 ring-slate-200',
    rejected: 'bg-red-50 text-red-700 ring-red-200',
    cancelled: 'bg-red-50 text-red-700 ring-red-200',
    pending: 'bg-amber-50 text-amber-700 ring-amber-200',
    new: 'bg-amber-50 text-amber-700 ring-amber-200',
    draft: 'bg-slate-100 text-slate-700 ring-slate-200',
    review: 'bg-blue-50 text-blue-700 ring-blue-200',
    under_review: 'bg-blue-50 text-blue-700 ring-blue-200',
    document_pending: 'bg-violet-50 text-violet-700 ring-violet-200',
    scheduled: 'bg-cyan-50 text-cyan-700 ring-cyan-200',
};

export default function StatusBadge({ status }: { status: string }) {
    return (
        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${colors[status] ?? 'bg-slate-100 text-slate-700 ring-slate-200'}`}>
            {labels[status] ?? status}
        </span>
    );
}