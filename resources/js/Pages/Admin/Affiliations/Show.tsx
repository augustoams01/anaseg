import Button from '@/Components/Button';
import StatusBadge from '@/Components/StatusBadge';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { Save } from 'lucide-react';
import { FormEvent } from 'react';

type Affiliation = {
    id: number;
    protocol: string;
    category?: string | null;
    name: string;
    cpf: string;
    rg?: string | null;
    issuing_agency?: string | null;
    birth_date?: string | null;
    email: string;
    phone: string;
    alternate_phone?: string | null;
    registration_number?: string | null;
    admission_year?: number | null;
    inss_formation?: string | null;
    workplace?: string | null;
    zip_code?: string | null;
    street?: string | null;
    number?: string | null;
    complement?: string | null;
    neighborhood?: string | null;
    state: string;
    city: string;
    notes?: string | null;
    bio?: string | null;
    instagram?: string | null;
    facebook?: string | null;
    x_profile?: string | null;
    linkedin?: string | null;
    how_known?: string | null;
    statute_accepted: boolean;
    data_consent_accepted: boolean;
    payroll_discount_authorized: boolean;
    status: string;
    review_notes?: string | null;
    user?: { name: string; nickname?: string | null; email: string; status: string } | null;
    reviewer?: { name: string } | null;
};

type Props = { affiliation: Affiliation; statuses: string[] };

const categoryLabels: Record<string, string> = {
    active: 'Ativo',
    retired: 'Aposentado',
};

export default function AffiliationShow({ affiliation, statuses }: Props) {
    const { data, setData, patch, processing, errors } = useForm({ status: affiliation.status, review_notes: affiliation.review_notes ?? '' });
    function submit(event: FormEvent) { event.preventDefault(); patch(route('admin.affiliations.status', affiliation.id), { preserveScroll: true }); }

    return (
        <AdminLayout title="Solicitação de filiação">
            <Head title={affiliation.protocol} />
            <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
                <article className="space-y-6">
                    <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="mb-4 flex flex-wrap items-center gap-3"><StatusBadge status={affiliation.status} /><span className="text-sm font-semibold text-slate-500">{affiliation.protocol}</span></div>
                        <h1 className="text-2xl font-black text-slate-950">{affiliation.name}</h1>
                        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <Info label="Categoria" value={categoryLabels[affiliation.category ?? ''] ?? '-'} />
                            <Info label="Matrícula" value={affiliation.registration_number ?? '-'} />
                            <Info label="Ano de admissão" value={affiliation.admission_year ?? '-'} />
                            <Info label="Formação no INSS" value={affiliation.inss_formation ?? '-'} />
                            <Info label="Conta" value={affiliation.user?.nickname ?? '-'} />
                            <Info label="Status da conta" value={affiliation.user?.status ?? '-'} />
                        </dl>
                    </section>

                    <Section title="Dados Pessoais">
                        <Info label="CPF" value={affiliation.cpf} />
                        <Info label="RG" value={affiliation.rg ?? '-'} />
                        <Info label="Órgão expedidor" value={affiliation.issuing_agency ?? '-'} />
                        <Info label="Nascimento" value={affiliation.birth_date ?? '-'} />
                        <Info label="E-mail pessoal" value={affiliation.email} />
                    </Section>

                    <Section title="Dados de Contato">
                        <Info label="WhatsApp" value={affiliation.phone} />
                        <Info label="Outro contato" value={affiliation.alternate_phone ?? '-'} />
                        <Info label="CEP" value={affiliation.zip_code ?? '-'} />
                        <Info label="Rua" value={affiliation.street ?? '-'} />
                        <Info label="Número" value={affiliation.number ?? '-'} />
                        <Info label="Complemento" value={affiliation.complement ?? '-'} />
                        <Info label="Bairro" value={affiliation.neighborhood ?? '-'} />
                        <Info label="Cidade/UF" value={`${affiliation.city}/${affiliation.state}`} />
                    </Section>

                    <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-black text-slate-950">Sobre Você</h2>
                        <p className="mt-4 whitespace-pre-wrap rounded-md bg-slate-50 p-4 leading-7 text-slate-700">{affiliation.bio ?? affiliation.notes ?? '-'}</p>
                        <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <Info label="Instagram" value={affiliation.instagram ?? '-'} />
                            <Info label="Facebook" value={affiliation.facebook ?? '-'} />
                            <Info label="X" value={affiliation.x_profile ?? '-'} />
                            <Info label="LinkedIn" value={affiliation.linkedin ?? '-'} />
                            <Info label="Como conheceu" value={affiliation.how_known ?? '-'} />
                        </dl>
                    </section>

                    <Section title="Termos">
                        <Info label="Estatuto" value={affiliation.statute_accepted ? 'Aceito' : 'Não aceito'} />
                        <Info label="Consentimento de dados" value={affiliation.data_consent_accepted ? 'Aceito' : 'Não aceito'} />
                        <Info label="Desconto em folha" value={affiliation.payroll_discount_authorized ? 'Autorizado' : 'Não autorizado'} />
                    </Section>
                </article>

                <form onSubmit={submit} className="h-fit rounded-md border border-slate-200 bg-white p-5 shadow-sm">
                    <label className="block"><span className="text-sm font-bold text-slate-800">Status</span><select value={data.status} onChange={(e) => setData('status', e.target.value)} className="mt-1 w-full rounded-md border-slate-300">{statuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></label>
                    {errors.status && <p className="mt-1 text-sm font-semibold text-red-600">{errors.status}</p>}
                    <label className="mt-5 block"><span className="text-sm font-bold text-slate-800">Notas da revisão</span><textarea value={data.review_notes} onChange={(e) => setData('review_notes', e.target.value)} className="mt-1 min-h-32 w-full rounded-md border-slate-300" /></label>
                    {errors.review_notes && <p className="mt-1 text-sm font-semibold text-red-600">{errors.review_notes}</p>}
                    <Button type="submit" disabled={processing} className="mt-5 w-full" icon={<Save className="h-4 w-4" />}>{processing ? 'Salvando...' : 'Atualizar solicitação'}</Button>
                </form>
            </div>
        </AdminLayout>
    );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm"><h2 className="text-lg font-black text-slate-950">{title}</h2><dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</dl></section>;
}

function Info({ label, value }: { label: string; value: React.ReactNode }) {
    return <div className="rounded-md bg-slate-50 p-4"><dt className="text-xs font-black uppercase tracking-wide text-slate-500">{label}</dt><dd className="mt-1 break-words font-semibold text-slate-900">{value}</dd></div>;
}