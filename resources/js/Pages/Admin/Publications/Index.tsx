import Button from '@/Components/Button';
import EmptyState from '@/Components/EmptyState';
import Pagination from '@/Components/Pagination';
import StatusBadge from '@/Components/StatusBadge';
import AdminLayout from '@/Layouts/AdminLayout';
import { Paginated } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Plus, Search } from 'lucide-react';
import { FormEvent, useState } from 'react';

type Publication = { id: number; title: string; slug: string; status: string; deleted_at?: string | null; author?: { name: string } };
type Props = { publications: Paginated<Publication>; filters: { search?: string; status?: string; trashed?: string }; statuses: string[] };

export default function PublicationsIndex({ publications, filters, statuses }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [status, setStatus] = useState(filters.status ?? '');
    const [trashed, setTrashed] = useState(filters.trashed ?? '');

    function submit(event: FormEvent) {
        event.preventDefault();
        router.get(route('admin.publications.index'), { search, status, trashed }, { preserveState: true, replace: true });
    }

    return (
        <AdminLayout title="Publicações" actions={<Button href={route('admin.publications.create')} icon={<Plus className="h-4 w-4" />}>Nova</Button>}>
            <Head title="Publicações" />
            <form onSubmit={submit} className="mb-5 grid gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_180px_180px_auto]">
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por título, slug ou resumo" className="min-h-11 rounded-md border-slate-300" />
                <select value={status} onChange={(e) => setStatus(e.target.value)} className="min-h-11 rounded-md border-slate-300"><option value="">Todos status</option>{statuses.map((item) => <option key={item} value={item}>{item}</option>)}</select>
                <select value={trashed} onChange={(e) => setTrashed(e.target.value)} className="min-h-11 rounded-md border-slate-300"><option value="">Ativas</option><option value="with">Com lixeira</option><option value="only">Só lixeira</option></select>
                <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-anaseg-blue px-4 py-2 text-sm font-bold text-white"><Search className="h-4 w-4" />Filtrar</button>
            </form>
            {publications.data.length ? (
                <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200 text-sm">
                            <thead className="bg-slate-50 text-left text-xs font-black uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">Título</th><th className="px-4 py-3">Autor</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Ações</th></tr></thead>
                            <tbody className="divide-y divide-slate-100">
                                {publications.data.map((publication) => (
                                    <tr key={publication.id} className={publication.deleted_at ? 'bg-red-50/40' : ''}>
                                        <td className="px-4 py-3 font-semibold text-slate-900">{publication.title}</td>
                                        <td className="px-4 py-3 text-slate-600">{publication.author?.name ?? '-'}</td>
                                        <td className="px-4 py-3"><StatusBadge status={publication.status} /></td>
                                        <td className="px-4 py-3 text-right"><Link href={route('admin.publications.show', publication.slug)} className="font-bold text-anaseg-blue hover:underline">Abrir</Link></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="px-4 pb-4"><Pagination data={publications} /></div>
                </div>
            ) : <EmptyState title="Nenhuma publicação encontrada" action={<Button href={route('admin.publications.create')}>Criar publicação</Button>} />}
        </AdminLayout>
    );
}