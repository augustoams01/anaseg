import Button from '@/Components/Button';
import PublicLayout from '@/Layouts/PublicLayout';
import { Head, useForm } from '@inertiajs/react';
import { Send } from 'lucide-react';
import { FormEvent } from 'react';

export default function Contact() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        post(route('contact.store'), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    }

    return (
        <PublicLayout>
            <Head title="Contato" />
            <section className="bg-blue-50">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-blue">Atendimento</p>
                    <h1 className="mt-2 text-4xl font-black text-slate-950">Contato</h1>
                    <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">Envie sua mensagem para a ANASEG. O registro será salvo no painel administrativo para acompanhamento interno.</p>
                </div>
            </section>
            <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:px-8">
                <aside className="rounded-md bg-anaseg-blue p-6 text-white">
                    <h2 className="text-2xl font-black">Endereço Escritório</h2>
                    <p className="mt-4 text-blue-50">Setor SHN Q2 BL F - Edifício Executive Office Tower, Brasília - DF</p>
                    <h3 className="mt-8 font-bold">Horário de Funcionamento</h3>
                    <p className="mt-2 text-blue-50">Segunda a sexta, 14h às 17h30</p>
                </aside>
                <form onSubmit={submit} className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Nome" error={errors.name}><input value={data.name} onChange={(e) => setData('name', e.target.value)} className="w-full rounded-md border-slate-300" required /></Field>
                        <Field label="E-mail" error={errors.email}><input type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} className="w-full rounded-md border-slate-300" required /></Field>
                        <Field label="Telefone" error={errors.phone}><input value={data.phone} onChange={(e) => setData('phone', e.target.value)} className="w-full rounded-md border-slate-300" /></Field>
                        <Field label="Assunto" error={errors.subject}><input value={data.subject} onChange={(e) => setData('subject', e.target.value)} className="w-full rounded-md border-slate-300" required /></Field>
                    </div>
                    <div className="mt-5"><Field label="Mensagem" error={errors.message}><textarea value={data.message} onChange={(e) => setData('message', e.target.value)} className="min-h-40 w-full rounded-md border-slate-300" required /></Field></div>
                    <div className="mt-6"><Button type="submit" disabled={processing} icon={<Send className="h-4 w-4" />}>{processing ? 'Enviando...' : 'Enviar mensagem'}</Button></div>
                </form>
            </section>
        </PublicLayout>
    );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
    return (
        <label className="block">
            <span className="text-sm font-bold text-slate-800">{label}</span>
            <div className="mt-1">{children}</div>
            {error && <p className="mt-1 text-sm font-semibold text-red-600">{error}</p>}
        </label>
    );
}