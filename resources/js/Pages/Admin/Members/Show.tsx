import Button from '@/Components/Button';
import StatusBadge from '@/Components/StatusBadge';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router } from '@inertiajs/react';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import { ReactNode } from 'react';

type Member = {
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
    reviewed_at?: string | null;
    user?: { name: string; nickname?: string | null; email: string; status: string } | null;
    reviewer?: { name: string } | null;
};

type Props = { member: Member };

const categoryLabels: Record<string, string> = {
    active: 'Ativo',
    retired: 'Aposentado',
};

export default function MemberShow({ member }: Props) {
    function destroy() {
        if (confirm('Deseja excluir este associado? A filiação será removida e a conta será desativada ou excluída quando for seguro.')) {
            router.delete(route('admin.members.destroy', member.id));
        }
    }

    return (
        <AdminLayout title="Cadastro do associado" actions={<Button href={route('admin.members.edit', member.id)} icon={<Pencil className="h-4 w-4" />}>Editar</Button>}>
            <Head title={member.name} />
            <div className="mb-5 flex flex-wrap gap-3">
                <Button href={route('admin.members.index')} variant="ghost" icon={<ArrowLeft className="h-4 w-4" />}>Voltar</Button>
                <Button type="button" variant="danger" icon={<Trash2 className="h-4 w-4" />} onClick={destroy}>Excluir associado</Button>
            </div>

            <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
                <article className="space-y-6">
                    <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="mb-4 flex flex-wrap items-center gap-3"><StatusBadge status={member.status} /><span className="text-sm font-semibold text-slate-500">{member.protocol}</span></div>
                        <h1 className="text-2xl font-black text-slate-950">{member.name}</h1>
                        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <Info label="Categoria" value={categoryLabels[member.category ?? ''] ?? '-'} />
                            <Info label="Matrícula" value={member.registration_number ?? '-'} />
                            <Info label="Ano de admissão" value={member.admission_year ?? '-'} />
                            <Info label="Formação no INSS" value={member.inss_formation ?? '-'} />
                            <Info label="Conta" value={member.user?.nickname ?? '-'} />
                            <Info label="Status da conta" value={<StatusBadge status={member.user?.status ?? 'inactive'} />} />
                        </dl>
                    </section>

                    <Section title="Dados Pessoais">
                        <Info label="CPF" value={member.cpf} />
                        <Info label="RG" value={member.rg ?? '-'} />
                        <Info label="Órgão expedidor" value={member.issuing_agency ?? '-'} />
                        <Info label="Nascimento" value={member.birth_date ?? '-'} />
                        <Info label="E-mail pessoal" value={member.email} />
                    </Section>

                    <Section title="Dados de Contato">
                        <Info label="WhatsApp" value={member.phone} />
                        <Info label="Outro contato" value={member.alternate_phone ?? '-'} />
                        <Info label="CEP" value={member.zip_code ?? '-'} />
                        <Info label="Rua" value={member.street ?? '-'} />
                        <Info label="Número" value={member.number ?? '-'} />
                        <Info label="Complemento" value={member.complement ?? '-'} />
                        <Info label="Bairro" value={member.neighborhood ?? '-'} />
                        <Info label="Cidade/UF" value={`${member.city}/${member.state}`} />
                    </Section>

                    <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-black text-slate-950">Sobre Você</h2>
                        <p className="mt-4 whitespace-pre-wrap rounded-md bg-slate-50 p-4 leading-7 text-slate-700">{member.bio ?? member.notes ?? '-'}</p>
                        <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <Info label="Instagram" value={member.instagram ?? '-'} />
                            <Info label="Facebook" value={member.facebook ?? '-'} />
                            <Info label="X" value={member.x_profile ?? '-'} />
                            <Info label="LinkedIn" value={member.linkedin ?? '-'} />
                            <Info label="Como conheceu" value={member.how_known ?? '-'} />
                        </dl>
                    </section>

                    <Section title="Termos">
                        <Info label="Estatuto" value={member.statute_accepted ? 'Aceito' : 'Não aceito'} />
                        <Info label="Consentimento de dados" value={member.data_consent_accepted ? 'Aceito' : 'Não aceito'} />
                        <Info label="Desconto em folha" value={member.payroll_discount_authorized ? 'Autorizado' : 'Não autorizado'} />
                    </Section>
                </article>

                <aside className="h-fit rounded-md border border-slate-200 bg-white p-5 shadow-sm">
                    <h2 className="text-lg font-black text-slate-950">Revisão</h2>
                    <dl className="mt-4 space-y-3 text-sm">
                        <Info label="Aprovado por" value={member.reviewer?.name ?? '-'} />
                        <Info label="Data da aprovação" value={member.reviewed_at ?? '-'} />
                    </dl>
                </aside>
            </div>
        </AdminLayout>
    );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
    return <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm"><h2 className="text-lg font-black text-slate-950">{title}</h2><dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</dl></section>;
}

function Info({ label, value }: { label: string; value: ReactNode }) {
    return <div className="rounded-md bg-slate-50 p-4"><dt className="text-xs font-black uppercase tracking-wide text-slate-500">{label}</dt><dd className="mt-1 break-words font-semibold text-slate-900">{value}</dd></div>;
}