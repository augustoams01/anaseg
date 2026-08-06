import AdminLayout from '@/Layouts/AdminLayout';
import StatusBadge from '@/Components/StatusBadge';
import { Head, Link } from '@inertiajs/react';
import { Mail, Newspaper, PencilLine, UserCheck, Users } from 'lucide-react';

type Props = {
    metrics: { users: number; pendingAffiliations: number; publications: number; drafts: number; newContacts: number };
    recentPublications: { id: number; title: string; slug: string; status: string; author?: { name: string } }[];
    recentContacts: { id: number; name: string; email: string; subject: string; status: string }[];
    recentAffiliations: { id: number; protocol: string; name: string; state: string; city: string; status: string }[];
};

export default function Dashboard({ metrics, recentPublications, recentContacts, recentAffiliations }: Props) {
    const cards = [
        ['Usuários', metrics.users, Users],
        ['Filiações pendentes', metrics.pendingAffiliations, UserCheck],
        ['Publicações', metrics.publications, Newspaper],
        ['Rascunhos', metrics.drafts, PencilLine],
        ['Novos contatos', metrics.newContacts, Mail],
    ] as const;

    return (
        <AdminLayout title="Dashboard">
            <Head title="Painel" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {cards.map(([label, value, Icon]) => (
                    <div key={label} className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between"><p className="text-sm font-semibold text-slate-500">{label}</p><Icon className="h-5 w-5 text-anaseg-blue" /></div>
                        <p className="mt-3 text-3xl font-black text-slate-950">{value}</p>
                    </div>
                ))}
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-3">
                <Panel title="Publicações recentes">
                    {recentPublications.map((item) => <Link key={item.id} href={route('admin.publications.show', item.slug)} className="block border-b border-slate-100 py-3 last:border-0"><span className="font-semibold text-slate-900">{item.title}</span><div className="mt-1"><StatusBadge status={item.status} /></div></Link>)}
                </Panel>
                <Panel title="Contatos recentes">
                    {recentContacts.map((item) => <Link key={item.id} href={route('admin.contacts.show', item.id)} className="block border-b border-slate-100 py-3 last:border-0"><span className="font-semibold text-slate-900">{item.subject}</span><p className="text-sm text-slate-500">{item.name} - {item.email}</p></Link>)}
                </Panel>
                <Panel title="Filiações recentes">
                    {recentAffiliations.map((item) => <Link key={item.id} href={route('admin.affiliations.show', item.id)} className="block border-b border-slate-100 py-3 last:border-0"><span className="font-semibold text-slate-900">{item.name}</span><p className="text-sm text-slate-500">{item.protocol} - {item.city}/{item.state}</p></Link>)}
                </Panel>
            </div>
        </AdminLayout>
    );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
    return <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm"><h2 className="text-lg font-black text-slate-950">{title}</h2><div className="mt-3">{children}</div></section>;
}