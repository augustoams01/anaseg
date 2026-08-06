import ApplicationLogo from '@/Components/ApplicationLogo';
import EmptyState from '@/Components/EmptyState';
import Pagination from '@/Components/Pagination';
import PublicLayout from '@/Layouts/PublicLayout';
import { Paginated } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { FormEvent, useState } from 'react';

type Media = { id: number; path: string; alt_text?: string | null };
type Publication = { id: number; title: string; slug: string; excerpt?: string | null; published_at?: string | null; featured_image?: Media | null };
type Props = { publications: Paginated<Publication>; filters: { search?: string } };

function mediaUrl(media?: Media | null) {
    if (!media?.path) return null;

    return media.path.startsWith('http') || media.path.startsWith('/') ? media.path : `/storage/${media.path}`;
}

export default function PublicationsIndex({ publications, filters }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');

    function submit(event: FormEvent) {
        event.preventDefault();
        router.get(route('publications.index'), { search }, { preserveState: true, replace: true });
    }

    return (
        <PublicLayout>
            <Head title="Publicações" />
            <section className="bg-blue-50">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-blue">Notícias e comunicados</p>
                    <h1 className="mt-2 text-4xl font-black text-slate-950">Publicações</h1>
                    <form onSubmit={submit} className="mt-6 flex max-w-xl gap-2">
                        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar publicações" className="min-h-11 flex-1 rounded-md border-slate-300" />
                        <button className="inline-flex min-h-11 items-center gap-2 rounded-md bg-anaseg-blue px-4 py-2 text-sm font-bold text-white" type="submit"><Search className="h-4 w-4" />Buscar</button>
                    </form>
                </div>
            </section>
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                {publications.data.length ? (
                    <>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {publications.data.map((publication) => {
                                const publicationImage = mediaUrl(publication.featured_image);

                                return (
                                    <Link href={route('publications.show', publication.slug)} key={publication.id} className="group rounded-md border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                                        <div className="mb-4 h-36 overflow-hidden rounded-md bg-gradient-to-br from-anaseg-blue to-[#003d80]">
                                            {publicationImage ? (
                                                <img src={publicationImage} alt={publication.featured_image?.alt_text ?? publication.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                                            ) : (
                                                <div className="flex h-full items-center justify-center p-5"><span className="rounded-md bg-white/95 px-5 py-3 shadow-sm"><ApplicationLogo className="h-12 w-auto max-w-[150px]" /></span></div>
                                            )}
                                        </div>
                                        <h2 className="text-lg font-black text-slate-950 group-hover:text-anaseg-blue">{publication.title}</h2>
                                        {publication.excerpt && <p className="mt-3 text-sm leading-6 text-slate-600">{publication.excerpt}</p>}
                                    </Link>
                                );
                            })}
                        </div>
                        <Pagination data={publications} />
                    </>
                ) : <EmptyState title="Nenhuma publicação encontrada" description="Ajuste a busca ou volte mais tarde para novas publicações." />}
            </section>
        </PublicLayout>
    );
}