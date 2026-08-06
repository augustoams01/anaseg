import Button from '@/Components/Button';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { Save } from 'lucide-react';
import { FormEvent } from 'react';

type Option = { id: number; name: string };
type Publication = {
    id: number;
    title: string;
    slug: string;
    subtitle?: string | null;
    excerpt?: string | null;
    content: string;
    status: string;
    external_url?: string | null;
    seo_title?: string | null;
    meta_description?: string | null;
    published_at?: string | null;
    scheduled_at?: string | null;
    categories?: Option[];
    tags?: Option[];
} | null;

type Props = { publication: Publication; statuses: string[]; categories: Option[]; tags: Option[] };

export default function PublicationForm({ publication, statuses, categories, tags }: Props) {
    const editing = Boolean(publication);
    const { data, setData, post, put, processing, errors } = useForm({
        title: publication?.title ?? '',
        slug: publication?.slug ?? '',
        subtitle: publication?.subtitle ?? '',
        excerpt: publication?.excerpt ?? '',
        content: publication?.content ?? '',
        status: publication?.status ?? 'draft',
        external_url: publication?.external_url ?? '',
        seo_title: publication?.seo_title ?? '',
        meta_description: publication?.meta_description ?? '',
        published_at: publication?.published_at ?? '',
        scheduled_at: publication?.scheduled_at ?? '',
        category_ids: publication?.categories?.map((item) => item.id) ?? [],
        tag_ids: publication?.tags?.map((item) => item.id) ?? [],
    });

    function toggleArray(field: 'category_ids' | 'tag_ids', id: number) {
        const current = data[field] as number[];
        setData(field, current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    }

    function submit(event: FormEvent) {
        event.preventDefault();
        if (publication) {
            put(route('admin.publications.update', publication.slug), { preserveScroll: true });
        } else {
            post(route('admin.publications.store'), { preserveScroll: true });
        }
    }

    return (
        <AdminLayout title={editing ? 'Editar publicação' : 'Nova publicação'}>
            <Head title={editing ? 'Editar publicação' : 'Nova publicação'} />
            <form onSubmit={submit} className="grid gap-6 xl:grid-cols-[1fr_320px]">
                <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="grid gap-5">
                        <Field label="Título" error={errors.title}><input value={data.title} onChange={(e) => setData('title', e.target.value)} className="w-full rounded-md border-slate-300" required /></Field>
                        <Field label="Slug" error={errors.slug}><input value={data.slug} onChange={(e) => setData('slug', e.target.value)} className="w-full rounded-md border-slate-300" placeholder="gerado automaticamente se ficar vazio" /></Field>
                        <Field label="Subtítulo" error={errors.subtitle}><input value={data.subtitle} onChange={(e) => setData('subtitle', e.target.value)} className="w-full rounded-md border-slate-300" /></Field>
                        <Field label="Resumo" error={errors.excerpt}><textarea value={data.excerpt} onChange={(e) => setData('excerpt', e.target.value)} className="min-h-24 w-full rounded-md border-slate-300" /></Field>
                        <Field label="Conteúdo HTML sanitizado" error={errors.content}><textarea value={data.content} onChange={(e) => setData('content', e.target.value)} className="min-h-72 w-full rounded-md border-slate-300 font-mono text-sm" required /></Field>
                    </div>
                </section>
                <aside className="space-y-6">
                    <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
                        <Field label="Status" error={errors.status}><select value={data.status} onChange={(e) => setData('status', e.target.value)} className="w-full rounded-md border-slate-300">{statuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></Field>
                        <div className="mt-5"><Field label="Publicado em" error={errors.published_at}><input type="datetime-local" value={data.published_at ?? ''} onChange={(e) => setData('published_at', e.target.value)} className="w-full rounded-md border-slate-300" /></Field></div>
                        <div className="mt-5"><Field label="Programar para" error={errors.scheduled_at}><input type="datetime-local" value={data.scheduled_at ?? ''} onChange={(e) => setData('scheduled_at', e.target.value)} className="w-full rounded-md border-slate-300" /></Field></div>
                    </section>
                    <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
                        <h2 className="font-black text-slate-950">Categorias</h2>
                        <div className="mt-3 grid gap-2">{categories.map((category) => <label key={category.id} className="flex gap-2 text-sm"><input type="checkbox" checked={data.category_ids.includes(category.id)} onChange={() => toggleArray('category_ids', category.id)} className="rounded border-slate-300 text-anaseg-blue" />{category.name}</label>)}</div>
                    </section>
                    <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
                        <h2 className="font-black text-slate-950">Tags</h2>
                        <div className="mt-3 grid gap-2">{tags.map((tag) => <label key={tag.id} className="flex gap-2 text-sm"><input type="checkbox" checked={data.tag_ids.includes(tag.id)} onChange={() => toggleArray('tag_ids', tag.id)} className="rounded border-slate-300 text-anaseg-blue" />{tag.name}</label>)}</div>
                    </section>
                    <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
                        <Field label="Título SEO" error={errors.seo_title}><input value={data.seo_title} onChange={(e) => setData('seo_title', e.target.value)} className="w-full rounded-md border-slate-300" /></Field>
                        <div className="mt-5"><Field label="Meta description" error={errors.meta_description}><textarea value={data.meta_description} onChange={(e) => setData('meta_description', e.target.value)} className="min-h-24 w-full rounded-md border-slate-300" /></Field></div>
                        <div className="mt-5"><Field label="URL externa" error={errors.external_url}><input value={data.external_url} onChange={(e) => setData('external_url', e.target.value)} className="w-full rounded-md border-slate-300" /></Field></div>
                    </section>
                    <Button type="submit" disabled={processing} className="w-full" icon={<Save className="h-4 w-4" />}>{processing ? 'Salvando...' : 'Salvar publicação'}</Button>
                </aside>
            </form>
        </AdminLayout>
    );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
    return <label className="block"><span className="text-sm font-bold text-slate-800">{label}</span><div className="mt-1">{children}</div>{error && <p className="mt-1 text-sm font-semibold text-red-600">{error}</p>}</label>;
}