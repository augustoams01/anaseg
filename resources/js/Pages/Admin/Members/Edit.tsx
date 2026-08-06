import Button from '@/Components/Button';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import { FormEvent, ReactNode } from 'react';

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
    zip_code?: string | null;
    street?: string | null;
    number?: string | null;
    complement?: string | null;
    neighborhood?: string | null;
    state: string;
    city: string;
    bio?: string | null;
    notes?: string | null;
    instagram?: string | null;
    facebook?: string | null;
    x_profile?: string | null;
    linkedin?: string | null;
    how_known?: string | null;
    statute_accepted: boolean;
    data_consent_accepted: boolean;
    payroll_discount_authorized: boolean;
    user?: { nickname?: string | null; email: string; status: string } | null;
};

type MemberForm = {
    category: string;
    registration_number: string;
    admission_year: string;
    inss_formation: string;
    nickname: string;
    email: string;
    user_status: string;
    name: string;
    birth_date: string;
    cpf: string;
    rg: string;
    issuing_agency: string;
    phone: string;
    alternate_phone: string;
    zip_code: string;
    street: string;
    number: string;
    complement: string;
    neighborhood: string;
    city: string;
    state: string;
    bio: string;
    instagram: string;
    facebook: string;
    x_profile: string;
    linkedin: string;
    how_known: string;
    statute_accepted: boolean;
    data_consent_accepted: boolean;
    payroll_discount_authorized: boolean;
};

type Props = { member: Member; categories: string[]; accountStatuses: string[] };

const states = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'];
const howKnownOptions = ['Grupos de WhatsApp', 'Google', 'Instagram', 'Facebook', 'LinkedIn', 'Colegas de trabalho', 'Evento ou reuniao', 'Outro'];
const categoryLabels: Record<string, string> = { active: 'Ativo', retired: 'Aposentado' };
const accountStatusLabels: Record<string, string> = { active: 'Ativa', inactive: 'Inativa' };

export default function MemberEdit({ member, categories, accountStatuses }: Props) {
    const { data, setData, put, processing, errors } = useForm<MemberForm>({
        category: member.category ?? 'active',
        registration_number: member.registration_number ?? '',
        admission_year: String(member.admission_year ?? ''),
        inss_formation: member.inss_formation ?? '',
        nickname: member.user?.nickname ?? '',
        email: member.user?.email ?? member.email,
        user_status: member.user?.status ?? 'active',
        name: member.name,
        birth_date: member.birth_date?.slice(0, 10) ?? '',
        cpf: member.cpf,
        rg: member.rg ?? '',
        issuing_agency: member.issuing_agency ?? '',
        phone: member.phone,
        alternate_phone: member.alternate_phone ?? '',
        zip_code: member.zip_code ?? '',
        street: member.street ?? '',
        number: member.number ?? '',
        complement: member.complement ?? '',
        neighborhood: member.neighborhood ?? '',
        city: member.city,
        state: member.state,
        bio: member.bio ?? member.notes ?? '',
        instagram: member.instagram ?? '',
        facebook: member.facebook ?? '',
        x_profile: member.x_profile ?? '',
        linkedin: member.linkedin ?? '',
        how_known: member.how_known ?? 'Grupos de WhatsApp',
        statute_accepted: member.statute_accepted,
        data_consent_accepted: member.data_consent_accepted,
        payroll_discount_authorized: member.payroll_discount_authorized,
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        put(route('admin.members.update', member.id), { preserveScroll: true });
    }

    return (
        <AdminLayout title="Editar associado">
            <Head title={`Editar ${member.name}`} />
            <div className="mb-5 flex flex-wrap gap-3">
                <Button href={route('admin.members.show', member.id)} variant="ghost" icon={<ArrowLeft className="h-4 w-4" />}>Voltar</Button>
            </div>

            <form onSubmit={submit} className="space-y-6">
                <FormSection title="Dados Iniciais">
                    <Field label="Categoria" error={errors.category}>
                        <select value={data.category} onChange={(event) => setData('category', event.target.value)} className="w-full rounded-md border-slate-300">
                            {categories.map((category) => <option key={category} value={category}>{categoryLabels[category] ?? category}</option>)}
                        </select>
                    </Field>
                    <Field label="Matrícula" error={errors.registration_number}>
                        <input value={data.registration_number} onChange={(event) => setData('registration_number', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="Ano de admissão no INSS" error={errors.admission_year}>
                        <input type="number" value={data.admission_year} onChange={(event) => setData('admission_year', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="Formação no INSS" error={errors.inss_formation}>
                        <input value={data.inss_formation} onChange={(event) => setData('inss_formation', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                </FormSection>

                <FormSection title="Usuário do Portal">
                    <Field label="Apelido" error={errors.nickname}>
                        <input value={data.nickname} onChange={(event) => setData('nickname', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="E-mail pessoal" error={errors.email}>
                        <input type="email" value={data.email} onChange={(event) => setData('email', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="Status da conta" error={errors.user_status}>
                        <select value={data.user_status} onChange={(event) => setData('user_status', event.target.value)} className="w-full rounded-md border-slate-300">
                            {accountStatuses.map((status) => <option key={status} value={status}>{accountStatusLabels[status] ?? status}</option>)}
                        </select>
                    </Field>
                </FormSection>

                <FormSection title="Dados Pessoais">
                    <Field label="Nome completo" error={errors.name}>
                        <input value={data.name} onChange={(event) => setData('name', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="Data de nascimento" error={errors.birth_date}>
                        <input type="date" value={data.birth_date} onChange={(event) => setData('birth_date', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="CPF" error={errors.cpf}>
                        <input value={data.cpf} onChange={(event) => setData('cpf', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="RG" error={errors.rg}>
                        <input value={data.rg} onChange={(event) => setData('rg', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="Órgão expedidor" error={errors.issuing_agency}>
                        <input value={data.issuing_agency} onChange={(event) => setData('issuing_agency', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                </FormSection>

                <FormSection title="Dados de Contato">
                    <Field label="WhatsApp" error={errors.phone}>
                        <input value={data.phone} onChange={(event) => setData('phone', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="Outro contato" error={errors.alternate_phone}>
                        <input value={data.alternate_phone} onChange={(event) => setData('alternate_phone', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="CEP" error={errors.zip_code}>
                        <input value={data.zip_code} onChange={(event) => setData('zip_code', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="Rua" error={errors.street}>
                        <input value={data.street} onChange={(event) => setData('street', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="Número" error={errors.number}>
                        <input value={data.number} onChange={(event) => setData('number', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="Complemento" error={errors.complement}>
                        <input value={data.complement} onChange={(event) => setData('complement', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="Bairro" error={errors.neighborhood}>
                        <input value={data.neighborhood} onChange={(event) => setData('neighborhood', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="Cidade" error={errors.city}>
                        <input value={data.city} onChange={(event) => setData('city', event.target.value)} className="w-full rounded-md border-slate-300" />
                    </Field>
                    <Field label="UF" error={errors.state}>
                        <select value={data.state} onChange={(event) => setData('state', event.target.value)} className="w-full rounded-md border-slate-300">
                            {states.map((state) => <option key={state} value={state}>{state}</option>)}
                        </select>
                    </Field>
                </FormSection>

                <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-black text-slate-950">Sobre Você</h2>
                    <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <Field label="Quem é você?" error={errors.bio} className="sm:col-span-2 lg:col-span-3">
                            <textarea value={data.bio} onChange={(event) => setData('bio', event.target.value)} className="min-h-36 w-full rounded-md border-slate-300" />
                        </Field>
                        <Field label="Instagram" error={errors.instagram}>
                            <input value={data.instagram} onChange={(event) => setData('instagram', event.target.value)} className="w-full rounded-md border-slate-300" />
                        </Field>
                        <Field label="Facebook" error={errors.facebook}>
                            <input value={data.facebook} onChange={(event) => setData('facebook', event.target.value)} className="w-full rounded-md border-slate-300" />
                        </Field>
                        <Field label="X" error={errors.x_profile}>
                            <input value={data.x_profile} onChange={(event) => setData('x_profile', event.target.value)} className="w-full rounded-md border-slate-300" />
                        </Field>
                        <Field label="LinkedIn" error={errors.linkedin}>
                            <input value={data.linkedin} onChange={(event) => setData('linkedin', event.target.value)} className="w-full rounded-md border-slate-300" />
                        </Field>
                        <Field label="Como conheceu a ANASEG" error={errors.how_known}>
                            <select value={data.how_known} onChange={(event) => setData('how_known', event.target.value)} className="w-full rounded-md border-slate-300">
                                {howKnownOptions.map((item) => <option key={item} value={item}>{item}</option>)}
                            </select>
                        </Field>
                    </div>
                </section>

                <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-black text-slate-950">Termos</h2>
                    <div className="mt-5 grid gap-3">
                        <CheckboxLine checked={data.statute_accepted} onChange={(value) => setData('statute_accepted', value)} error={errors.statute_accepted}>Aceitou os termos do Estatuto da ANASEG.</CheckboxLine>
                        <CheckboxLine checked={data.data_consent_accepted} onChange={(value) => setData('data_consent_accepted', value)} error={errors.data_consent_accepted}>Aceitou o termo de consentimento para tratamento de dados.</CheckboxLine>
                        <CheckboxLine checked={data.payroll_discount_authorized} onChange={(value) => setData('payroll_discount_authorized', value)} error={errors.payroll_discount_authorized}>Autorizou desconto em folha.</CheckboxLine>
                    </div>
                </section>

                <div className="flex justify-end">
                    <Button type="submit" disabled={processing} icon={<Save className="h-4 w-4" />}>{processing ? 'Salvando...' : 'Salvar associado'}</Button>
                </div>
            </form>
        </AdminLayout>
    );
}

function FormSection({ title, children }: { title: string; children: ReactNode }) {
    return <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm"><h2 className="text-lg font-black text-slate-950">{title}</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div></section>;
}

function Field({ label, error, children, className = '' }: { label: string; error?: string; children: ReactNode; className?: string }) {
    return <label className={`block ${className}`}><span className="text-sm font-bold text-slate-800">{label}</span><div className="mt-1">{children}</div>{error && <p className="mt-1 text-sm font-semibold text-red-600">{error}</p>}</label>;
}

function CheckboxLine({ checked, onChange, error, children }: { checked: boolean; onChange: (value: boolean) => void; error?: string; children: ReactNode }) {
    return (
        <label className="flex items-start gap-3 rounded-md border border-slate-200 p-4 text-sm font-semibold text-slate-700">
            <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="mt-0.5 rounded border-slate-300 text-anaseg-blue focus:ring-anaseg-blue" />
            <span>{children}{error && <span className="mt-1 block text-red-600">{error}</span>}</span>
        </label>
    );
}