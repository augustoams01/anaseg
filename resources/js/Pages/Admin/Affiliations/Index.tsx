import EmptyState from '@/Components/EmptyState';
import Pagination from '@/Components/Pagination';
import StatusBadge from '@/Components/StatusBadge';
import AdminLayout from '@/Layouts/AdminLayout';
import { Paginated } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { FormEvent, useState } from 'react';

type Affiliation = { id: number; protocol: string; name: string; email: string; state: string; city: string; status: string };
type Props = { affiliations: Paginated<Affiliation>; filters: { search?: string; status?: string }; statuses: string[] };

export default function AffiliationsIndex({ affiliations, filters, statuses }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [status, setStatus] = useState(filters.status ?? '');
    function submit(event: FormEvent) { event.preventDefault(); router.get(route('admin.affiliations.index'), { search, status }, { preserveState: true, replace: true }); }

    return (
        <AdminLayout title="Filiações">
            <Head title="Filiações" />
            <form onSubmit={submit} className="mb-5 grid gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_180px_auto]">
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por nome, e-mail, CPF ou protocolo" className="min-h-11 rounded-md border-slate-300" />
                <select value={status} onChange={(e) => setStatus(e.target.value)} className="min-h-11 rounded-md border-slate-300"><option value="">Todos</option>{statuses.map((item) => <option key={item} value={item}>{item}</option>)}</select>
                <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-anaseg-blue px-4 py-2 text-sm font-bold text-white"><Search className="h-4 w-4" />Filtrar</button>
            </form>
            {affiliations.data.length ? <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm"><div className="overflow-x-auto"><table className="min-w-full divide-y divide-slate-200 text-sm"><thead className="bg-slate-50 text-left text-xs font-black uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">Protocolo</th><th className="px-4 py-3">Solicitante</th><th className="px-4 py-3">Local</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Ações</th></tr></thead><tbody className="divide-y divide-slate-100">{affiliations.data.map((item) => <tr key={item.id}><td className="px-4 py-3 font-semibold text-slate-900">{item.protocol}</td><td className="px-4 py-3 text-slate-600">{item.name}<br /><span className="text-xs">{item.email}</span></td><td className="px-4 py-3 text-slate-600">{item.city}/{item.state}</td><td className="px-4 py-3"><StatusBadge status={item.status} /></td><td className="px-4 py-3 text-right"><Link href={route('admin.affiliations.show', item.id)} className="font-bold text-anaseg-blue hover:underline">Abrir</Link></td></tr>)}</tbody></table></div><div className="px-4 pb-4"><Pagination data={affiliations} /></div></div> : <EmptyState title="Nenhuma filiação encontrada" />}
        </AdminLayout>
    );
}