import Button from '@/Components/Button';
import StatusBadge from '@/Components/StatusBadge';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router } from '@inertiajs/react';
import { Archive, CheckCircle2, Edit, Trash2 } from 'lucide-react';

type Publication = {
    id: number;
    title: string;
    slug: string;
    subtitle?: string | null;
    excerpt?: string | null;
    content: string;
    status: string;
    author?: { name: string };
    categories?: { id: number; name: string }[];
    tags?: { id: number; name: string }[];
};

type Props = { publication: Publication };

export default function PublicationShow({ publication }: Props) {
    function remove() {
        if (confirm('Enviar esta publicação para a lixeira?')) {
            router.delete(route('admin.publications.destroy', publication.slug), { preserveScroll: true });
        }
    }

    return (
        <AdminLayout title="Publicação" actions={<Button href={route('admin.publications.edit', publication.slug)} icon={<Edit className="h-4 w-4" />}>Editar</Button>}>
            <Head title={publication.title} />
            <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
                <article className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="mb-5 flex flex-wrap items-center gap-3"><StatusBadge status={publication.status} /><span className="text-sm text-slate-500">Autor: {publication.author?.name ?? '-'}</span></div>
                    <h1 className="text-3xl font-black text-slate-950">{publication.title}</h1>
                    {publication.subtitle && <p className="mt-2 text-lg font-semibold text-slate-700">{publication.subtitle}</p>}
                    {publication.excerpt && <p className="mt-5 rounded-md bg-slate-50 p-4 text-slate-700">{publication.excerpt}</p>}
                    <div className="prose prose-slate mt-8 max-w-none" dangerouslySetInnerHTML={{ __html: publication.content }} />
                </article>
                <aside className="space-y-5">
                    <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
                        <h2 className="font-black text-slate-950">Ações</h2>
                        <div className="mt-4 grid gap-2">
                            <Button type="button" variant="secondary" icon={<CheckCircle2 className="h-4 w-4" />} onClick={() => router.patch(route('admin.publications.publish', publication.slug), {}, { preserveScroll: true })}>Publicar</Button>
                            <Button type="button" variant="outline" icon={<Archive className="h-4 w-4" />} onClick={() => router.patch(route('admin.publications.archive', publication.slug), {}, { preserveScroll: true })}>Arquivar</Button>
                            <Button type="button" variant="danger" icon={<Trash2 className="h-4 w-4" />} onClick={remove}>Excluir</Button>
                        </div>
                    </section>
                    <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
                        <h2 className="font-black text-slate-950">Taxonomia</h2>
                        <p className="mt-3 text-sm font-semibold text-slate-500">Categorias</p>
                        <div className="mt-2 flex flex-wrap gap-2">{publication.categories?.map((item) => <span key={item.id} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-anaseg-blue">{item.name}</span>)}</div>
                        <p className="mt-5 text-sm font-semibold text-slate-500">Tags</p>
                        <div className="mt-2 flex flex-wrap gap-2">{publication.tags?.map((item) => <span key={item.id} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{item.name}</span>)}</div>
                    </section>
                </aside>
            </div>
        </AdminLayout>
    );
}