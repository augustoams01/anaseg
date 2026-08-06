import ApplicationLogo from '@/Components/ApplicationLogo';
import Button from '@/Components/Button';
import EmptyState from '@/Components/EmptyState';
import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link } from '@inertiajs/react';
import { ArrowRight, CalendarDays, Eye, Scale, ShieldCheck, UsersRound } from 'lucide-react';

type Category = { id: number; name: string; slug: string };
type Media = { id: number; path: string; alt_text?: string | null };
type Publication = {
    id: number;
    title: string;
    slug: string;
    excerpt?: string | null;
    published_at?: string | null;
    author?: { id: number; name: string };
    categories?: Category[];
    featured_image?: Media | null;
};

type Props = {
    featuredPublication?: Publication | null;
    latestPublications: Publication[];
    faqs: { id: number; question: string; answer: string; category?: string | null }[];
    settings: Record<string, string>;
};

const formation = [
    ['Qualquer Área', 36],
    ['Serviço Social', 32],
    ['Ciências Contábeis', 5],
    ['Direito', 3],
    ['Engenharias', 4],
    ['Outros', 19],
];

const regions = [
    ['SR IV', 24],
    ['SR I', 22],
    ['SR Sul', 17],
    ['SR II', 12],
];

function mediaUrl(media?: Media | null) {
    if (!media?.path) return null;

    return media.path.startsWith('http') || media.path.startsWith('/') ? media.path : `/storage/${media.path}`;
}

export default function Home({ featuredPublication, latestPublications, faqs, settings }: Props) {
    const sidebarPublications = latestPublications.slice(0, 4);
    const featuredImage = mediaUrl(featuredPublication?.featured_image);

    return (
        <PublicLayout settings={settings}>
            <Head>
                <title>{settings.site_name ?? 'ANASEG'}</title>
                <meta name="description" content={settings.hero_text ?? 'Portal oficial da ANASEG.'} />
            </Head>

            <section className="relative min-h-[420px] overflow-hidden bg-anaseg-blue">
                <img src="/images/anaseg-hero.png" alt="Fachada institucional moderna" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-anaseg-blue via-anaseg-blue/82 to-anaseg-blue/10" />
                <div className="relative mx-auto flex min-h-[420px] max-w-7xl items-center px-4 py-14 sm:px-6 lg:px-8">
                    <div className="max-w-2xl text-white">
                        <h1 className="text-4xl font-black leading-tight sm:text-5xl">
                            {settings.hero_title ?? 'Seja bem-vindo ao portal oficial da ANASEG'}
                            <span className="block text-3xl sm:text-4xl">{settings.hero_subtitle ?? 'A casa dos Analistas do Seguro Social.'}</span>
                        </h1>
                        <p className="mt-5 max-w-xl text-lg font-medium text-blue-50">{settings.hero_text ?? 'Fique por dentro das últimas publicações.'}</p>
                        <div className="mt-7 flex flex-wrap gap-3">
                            <Button href={route('affiliation.create')} icon={<ArrowRight className="h-4 w-4" />}>Clique Aqui</Button>
                            <Button href={route('about')} variant="outline">Conheça a ANASEG</Button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-blue">Fique informado, siga em frente</p>
                        <h2 className="mt-2 text-3xl font-black text-slate-950">Últimas Publicações</h2>
                    </div>
                    <Button href={route('publications.index')} icon={<ArrowRight className="h-4 w-4" />}>Visualizar Todas</Button>
                </div>

                {featuredPublication ? (
                    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
                        <Link href={route('publications.show', featuredPublication.slug)} className="group overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg lg:min-h-[520px]">
                            <div className="relative min-h-72 overflow-hidden bg-anaseg-blue lg:min-h-[340px]">
                                {featuredImage ? (
                                    <img src={featuredImage} alt={featuredPublication.featured_image?.alt_text ?? featuredPublication.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                                ) : (
                                    <div className="absolute inset-0 bg-gradient-to-br from-anaseg-blue to-[#003d80]" />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-anaseg-blue/90 via-anaseg-blue/35 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8">
                                    <p className="text-sm font-black uppercase tracking-[0.2em] text-anaseg-gold">ANASEG na imprensa</p>
                                    <h3 className="mt-3 max-w-xl text-3xl font-black leading-tight">{featuredPublication.title}</h3>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-black uppercase text-slate-900 group-hover:text-anaseg-blue">{featuredPublication.title}</h3>
                                <p className="mt-3 text-sm leading-6 text-slate-600">{featuredPublication.excerpt}</p>
                            </div>
                        </Link>
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-rows-2">
                            {sidebarPublications.map((publication) => {
                                const publicationImage = mediaUrl(publication.featured_image);

                                return (
                                    <Link key={publication.id} href={route('publications.show', publication.slug)} className="group flex min-h-[230px] flex-col rounded-md border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                                        <div className="mb-4 h-24 shrink-0 overflow-hidden rounded-md bg-gradient-to-br from-blue-700 to-anaseg-blue lg:h-28">
                                            {publicationImage ? (
                                                <img src={publicationImage} alt={publication.featured_image?.alt_text ?? publication.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                                            ) : (
                                                <div className="flex h-full items-center justify-center p-4"><span className="rounded-md bg-white/95 px-4 py-2 shadow-sm"><ApplicationLogo className="h-10 w-auto max-w-[130px]" /></span></div>
                                            )}
                                        </div>
                                        <h3 className="text-sm font-black uppercase leading-5 text-slate-900 group-hover:text-anaseg-blue">{publication.title}</h3>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    <EmptyState title="Nenhuma publicação publicada" description="Quando uma publicação for marcada como publicada no painel, ela aparecerá aqui automaticamente." />
                )}
            </section>

            <section className="border-y border-slate-100 bg-white">
                <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
                    <div className="relative min-h-72 overflow-hidden rounded-md bg-anaseg-blue shadow-sm">
                        <img src="/images/anaseg-institutional-home.png" alt="Profissionais representando a ANASEG em ambiente institucional" className="absolute inset-0 h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-anaseg-blue/80 via-anaseg-blue/10 to-transparent" />
                        <div className="absolute bottom-6 left-6 rounded-md bg-white/95 px-5 py-3 text-anaseg-blue shadow-lg backdrop-blur">
                            <p className="text-sm font-bold">Somos</p>
                            <p className="text-4xl font-black">{Number(settings.members_count ?? 0).toLocaleString('pt-BR')}</p>
                        </div>
                    </div>
                    <div>
                        <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-blue">Institucional</p>
                        <h2 className="mt-2 text-3xl font-black text-slate-950">ANASEG</h2>
                        <p className="mt-4 leading-7 text-slate-600">A ANASEG é a Associação Nacional dos Analistas do Seguro Social, criada para representar, fortalecer e defender os interesses da carreira de Analista do Seguro Social em âmbito nacional.</p>
                        <p className="mt-4 font-semibold italic text-slate-700">“Juntos somos mais fortes” é o nosso lema.</p>
                        <div className="mt-6 flex items-start gap-3 rounded-md border border-blue-100 bg-blue-50 p-4">
                            <CalendarDays className="mt-1 h-6 w-6 text-anaseg-blue" />
                            <div>
                                <h3 className="font-bold text-slate-950">Fundada oficialmente em novembro de 2024</h3>
                                <p className="mt-1 text-sm leading-6 text-slate-600">Atuação focada na valorização profissional, defesa de direitos e fortalecimento da gestão previdenciária e da seguridade social.</p>
                            </div>
                        </div>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Button href={route('about')}>Quem Somos</Button>
                            <Button href={route('boards.executive')} variant="outline">Nossa História</Button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-gradient-to-b from-blue-50 to-white py-14">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-blue">Premissas e fundamentos da ANASEG</p>
                        <h2 className="mt-2 text-3xl font-black text-slate-950">Nossos Princípios Fundamentais</h2>
                    </div>
                    <div className="mt-8 grid gap-6 md:grid-cols-3">
                        {[
                            [UsersRound, 'Nossa Missão', 'Promover a valorização e o desenvolvimento profissional dos Analistas do Seguro Social, atuando na defesa dos direitos da categoria.'],
                            [Eye, 'Nossa Visão', 'Ser reconhecida como a principal entidade representativa dos Analistas do Seguro Social em âmbito nacional.'],
                            [Scale, 'Nossos Valores', 'Independência democrática, ética, integridade, transparência, eficiência, profissionalismo e liberdade associativa.'],
                        ].map(([Icon, title, text]) => (
                            <article key={String(title)} className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-anaseg-blue text-white"><Icon className="h-6 w-6" /></div>
                                <h3 className="mt-5 text-xl font-black text-anaseg-blue">{title as string}</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-600">{text as string}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
                <div className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-blue">Mapa dos Analistas</p>
                    <h2 className="mt-2 text-2xl font-black text-slate-950">Perfil dos Analistas do Seguro Social em Atividade</h2>
                    <div className="mt-6 space-y-4">
                        {formation.map(([label, value]) => (
                            <div key={String(label)}>
                                <div className="mb-1 flex justify-between text-sm font-semibold"><span>{label}</span><span>{value}%</span></div>
                                <div className="h-3 rounded-full bg-slate-100"><div className="h-3 rounded-full bg-anaseg-gold" style={{ width: `${value}%` }} /></div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="grid gap-6">
                    <div className="rounded-md bg-anaseg-blue p-6 text-white shadow-sm">
                        <ShieldCheck className="h-9 w-9" />
                        <h3 className="mt-4 text-2xl font-black">Origem do Cargo</h3>
                        <p className="mt-3 text-sm leading-6 text-blue-50">O cargo de Analista do Seguro Social foi criado em 2003 para fortalecer a administração previdenciária com nível superior e profissionalização técnica.</p>
                    </div>
                    <div className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                        <h3 className="text-xl font-black text-slate-950">Distribuição Regional</h3>
                        <div className="mt-5 space-y-4">
                            {regions.map(([label, value]) => (
                                <div key={String(label)}>
                                    <div className="mb-1 flex justify-between text-sm font-semibold"><span>{label}</span><span>{value}%</span></div>
                                    <div className="h-3 rounded-full bg-slate-100"><div className="h-3 rounded-full bg-anaseg-gold" style={{ width: `${value}%` }} /></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative overflow-hidden bg-anaseg-blue">
                <img src="/images/anaseg-affiliation-cta.png" alt="Profissionais em reunião formal" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-anaseg-blue via-anaseg-blue/80 to-transparent" />
                <div className="relative mx-auto max-w-7xl px-4 py-14 text-white sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-black">Faça Parte Desta História</h2>
                    <p className="mt-3 max-w-2xl text-blue-50">Filie-se à ANASEG e fortaleça a representatividade dos Analistas do Seguro Social.</p>
                    <div className="mt-6"><Button href={route('affiliation.create')} icon={<ArrowRight className="h-4 w-4" />}>Clique Aqui</Button></div>
                </div>
            </section>
        </PublicLayout>
    );
}