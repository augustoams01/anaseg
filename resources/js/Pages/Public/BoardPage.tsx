import EmptyState from '@/Components/EmptyState';
import PublicLayout from '@/Layouts/PublicLayout';
import { Head } from '@inertiajs/react';

type Member = { id: number; name: string; position: string; biography?: string | null; email?: string | null };
type Board = { id: number; name: string; description?: string | null; members: Member[] } | null;

type Props = { title: string; board: Board };

export default function BoardPage({ title, board }: Props) {
    return (
        <PublicLayout>
            <Head title={title} />
            <section className="bg-blue-50">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-blue">Governança</p>
                    <h1 className="mt-2 text-4xl font-black text-slate-950">{title}</h1>
                    {board?.description && <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">{board.description}</p>}
                </div>
            </section>
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                {board?.members?.length ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {board.members.map((member) => (
                            <article key={member.id} className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-xl font-black text-anaseg-blue">{member.name.slice(0, 1)}</div>
                                <h2 className="mt-5 text-xl font-black text-slate-950">{member.name}</h2>
                                <p className="font-semibold text-anaseg-blue">{member.position}</p>
                                {member.biography && <p className="mt-3 text-sm leading-6 text-slate-600">{member.biography}</p>}
                            </article>
                        ))}
                    </div>
                ) : (
                    <EmptyState title="Composição ainda não cadastrada" description="Quando a diretoria ou conselho for administrado no painel, os membros aparecerão nesta página." />
                )}
            </section>
        </PublicLayout>
    );
}