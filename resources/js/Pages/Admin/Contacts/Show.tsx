import Button from '@/Components/Button';
import StatusBadge from '@/Components/StatusBadge';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { Save } from 'lucide-react';
import { FormEvent } from 'react';

type Message = { id: number; name: string; email: string; phone?: string | null; subject: string; message: string; status: string; created_at: string; handler?: { name: string } | null };
type Props = { message: Message; statuses: string[] };

export default function ContactShow({ message, statuses }: Props) {
    const { data, setData, patch, processing, errors } = useForm({ status: message.status });
    function submit(event: FormEvent) { event.preventDefault(); patch(route('admin.contacts.status', message.id), { preserveScroll: true }); }

    return (
        <AdminLayout title="Mensagem de contato">
            <Head title={message.subject} />
            <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
                <article className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="mb-4"><StatusBadge status={message.status} /></div>
                    <h1 className="text-2xl font-black text-slate-950">{message.subject}</h1>
                    <div className="mt-4 rounded-md bg-slate-50 p-4 text-sm text-slate-700"><p><strong>Nome:</strong> {message.name}</p><p><strong>E-mail:</strong> {message.email}</p>{message.phone && <p><strong>Telefone:</strong> {message.phone}</p>}</div>
                    <p className="mt-6 whitespace-pre-wrap leading-7 text-slate-700">{message.message}</p>
                </article>
                <form onSubmit={submit} className="h-fit rounded-md border border-slate-200 bg-white p-5 shadow-sm">
                    <label className="block"><span className="text-sm font-bold text-slate-800">Status</span><select value={data.status} onChange={(e) => setData('status', e.target.value)} className="mt-1 w-full rounded-md border-slate-300">{statuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></label>
                    {errors.status && <p className="mt-1 text-sm font-semibold text-red-600">{errors.status}</p>}
                    <Button type="submit" disabled={processing} className="mt-5 w-full" icon={<Save className="h-4 w-4" />}>{processing ? 'Salvando...' : 'Atualizar status'}</Button>
                </form>
            </div>
        </AdminLayout>
    );
}