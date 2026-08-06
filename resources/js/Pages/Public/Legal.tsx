import PublicLayout from '@/Layouts/PublicLayout';
import { Head } from '@inertiajs/react';

type Props = { title: string; body: string };

export default function Legal({ title, body }: Props) {
    return (
        <PublicLayout>
            <Head title={title} />
            <section className="bg-blue-50">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-blue">Transparência</p>
                    <h1 className="mt-2 text-4xl font-black text-slate-950">{title}</h1>
                </div>
            </section>
            <article className="mx-auto max-w-4xl px-4 py-12 text-lg leading-8 text-slate-700 sm:px-6 lg:px-8">
                {body}
            </article>
        </PublicLayout>
    );
}