import Button from '@/Components/Button';
import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

type Media = { id: number; path: string; alt_text?: string | null };

type Publication = {
    id: number;
    title: string;
    slug: string;
    subtitle?: string | null;
    excerpt?: string | null;
    content: string;
    seo_title?: string | null;
    meta_description?: string | null;
    published_at?: string | null;
    author?: { id: number; name: string };
    categories?: { id: number; name: string; slug: string }[];
    tags?: { id: number; name: string; slug: string }[];
    featured_image?: Media | null;
};

type Props = { publication: Publication; related: Publication[] };

function mediaUrl(media?: Media | null) {
    if (!media?.path) return null;

    return media.path.startsWith('http') || media.path.startsWith('/') ? media.path : `/storage/${media.path}`;
}

export default function PublicationShow({ publication, related }: Props) {
    const featuredImage = mediaUrl(publication.featured_image);

    return (
        <PublicLayout>
            <Head>
                <title>{publication.seo_title ?? publication.title}</title>
                {publication.meta_description && <meta name="description" content={publication.meta_description} />}
            </Head>
            <article>
                <section className="bg-blue-50">
                    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
                        <Button href={route('publications.index')} variant="ghost" icon={<ArrowLeft className="h-4 w-4" />}>Voltar</Button>
                        <h1 className="mt-5 text-4xl font-black leading-tight text-slate-950">{publication.title}</h1>
                        {publication.subtitle && <p className="mt-4 text-xl font-semibold text-slate-700">{publication.subtitle}</p>}
                        {featuredImage && (
                            <div className="mt-8 overflow-hidden rounded-md bg-anaseg-blue shadow-sm">
                                <img src={featuredImage} alt={publication.featured_image?.alt_text ?? publication.title} className="aspect-[16/9] w-full object-cover" />
                            </div>
                        )}
                    </div>
                </section>
                <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
                    <div className="prose prose-slate max-w-none" dangerouslySetInnerHTML={{ __html: publication.content }} />
                    {publication.tags?.length ? <div className="mt-8 flex flex-wrap gap-2">{publication.tags.map((tag) => <span key={tag.id} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-anaseg-blue">{tag.name}</span>)}</div> : null}
                </div>
            </article>
            {related.length ? (
                <section className="border-t border-slate-100 bg-slate-50 py-12">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-black text-slate-950">Publicações relacionadas</h2>
                        <div className="mt-6 grid gap-6 md:grid-cols-3">
                            {related.map((item) => {
                                const relatedImage = mediaUrl(item.featured_image);

                                return (
                                    <Link key={item.id} href={route('publications.show', item.slug)} className="group rounded-md border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                                        {relatedImage && <img src={relatedImage} alt={item.featured_image?.alt_text ?? item.title} className="mb-4 aspect-[16/9] w-full rounded-md object-cover transition duration-500 group-hover:scale-[1.02]" />}
                                        <h3 className="font-black text-slate-950 group-hover:text-anaseg-blue">{item.title}</h3>
                                        {item.excerpt && <p className="mt-2 text-sm leading-6 text-slate-600">{item.excerpt}</p>}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </section>
            ) : null}
        </PublicLayout>
    );
}