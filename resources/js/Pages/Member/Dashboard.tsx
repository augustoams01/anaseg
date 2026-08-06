import MemberLayout from '@/Layouts/MemberLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <MemberLayout title="Área do associado">
            <Head title="Área do associado" />
            <div className="grid gap-5 md:grid-cols-3">
                <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm"><h2 className="font-black text-slate-950">Perfil</h2><p className="mt-2 text-sm leading-6 text-slate-600">Atualize seus dados permitidos e acompanhe sua conta.</p></section>
                <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm"><h2 className="font-black text-slate-950">Documentos</h2><p className="mt-2 text-sm leading-6 text-slate-600">Documentos restritos serão exibidos quando o módulo for administrado.</p></section>
                <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm"><h2 className="font-black text-slate-950">Comunidade</h2><p className="mt-2 text-sm leading-6 text-slate-600">Enquetes, avaliações e fórum serão liberados por permissão.</p></section>
            </div>
        </MemberLayout>
    );
}