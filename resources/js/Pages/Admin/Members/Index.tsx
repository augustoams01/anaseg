import EmptyState from '@/Components/EmptyState';
import Pagination from '@/Components/Pagination';
import StatusBadge from '@/Components/StatusBadge';
import AdminLayout from '@/Layouts/AdminLayout';
import { Paginated } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { FormEvent, useState } from 'react';

type Member = {
    id: number;
    protocol: string;
    name: string;
    email: string;
    cpf: string;
    registration_number?: string | null;
    state: string;
    city: string;
    status: string;
    user?: { nickname?: string | null; email: string; status: string } | null;
};

type Props = {
    members: Paginated<Member>;
    filters: { search?: string; account_status?: string };
    accountStatuses: string[];
};

export default function MembersIndex({ members, filters, accountStatuses }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [accountStatus, setAccountStatus] = useState(filters.account_status ?? '');

    function submit(event: FormEvent) {
        event.preventDefault();
        router.get(route('admin.members.index'), { search, account_status: accountStatus }, { preserveState: true, replace: true });
    }

    return (
        <AdminLayout title="Associados">
            <Head title="Associados" />
            <form onSubmit={submit} className="mb-5 grid gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_190px_auto]">
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar por nome, e-mail, CPF, matrícula ou protocolo" className="min-h-11 rounded-md border-slate-300" />
                <select value={accountStatus} onChange={(event) => setAccountStatus(event.target.value)} className="min-h-11 rounded-md border-slate-300">
                    <option value="">Todas as contas</option>
                    {accountStatuses.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
                <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-anaseg-blue px-4 py-2 text-sm font-bold text-white"><Search className="h-4 w-4" />Filtrar</button>
            </form>

            {members.data.length ? (
                <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200 text-sm">
                            <thead className="bg-slate-50 text-left text-xs font-black uppercase tracking-wide text-slate-500">
                                <tr>
                                    <th className="px-4 py-3">Associado</th>
                                    <th className="px-4 py-3">Matrícula</th>
                                    <th className="px-4 py-3">Local</th>
                                    <th className="px-4 py-3">Conta</th>
                                    <th className="px-4 py-3 text-right">Ações</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {members.data.map((member) => (
                                    <tr key={member.id}>
                                        <td className="px-4 py-3">
                                            <div className="font-semibold text-slate-900">{member.name}</div>
                                            <div className="text-xs text-slate-500">{member.email}</div>
                                            <div className="mt-1 text-xs text-slate-400">{member.protocol}</div>
                                        </td>
                                        <td className="px-4 py-3 text-slate-600">{member.registration_number ?? '-'}</td>
                                        <td className="px-4 py-3 text-slate-600">{member.city}/{member.state}</td>
                                        <td className="px-4 py-3"><StatusBadge status={member.user?.status ?? 'inactive'} /></td>
                                        <td className="px-4 py-3 text-right">
                                            <Link href={route('admin.members.show', member.id)} className="font-bold text-anaseg-blue hover:underline">Abrir</Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="px-4 pb-4"><Pagination data={members} /></div>
                </div>
            ) : <EmptyState title="Nenhum associado encontrado" description="Aprove uma solicitação de filiação para que ela apareça nesta área." />}
        </AdminLayout>
    );
}