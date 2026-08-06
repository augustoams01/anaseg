import Button from '@/Components/Button';
import PublicLayout from '@/Layouts/PublicLayout';
import { Head } from '@inertiajs/react';
import { ArrowRight, BadgePercent, CheckCircle2, HeartPulse, Plane, ShoppingBag, Ticket } from 'lucide-react';

type Props = { settings: Record<string, string> };

const pillars = [
    'Defesa dos interesses da carreira de Analista do Seguro Social.',
    'Atuacao tecnica e institucional junto a orgaos publicos e sociedade.',
    'Compromisso com transparencia, democracia interna e etica associativa.',
];

const clubHighlights = [
    [Ticket, 'Cinema e lazer'],
    [HeartPulse, 'Farmacias'],
    [Plane, 'Turismo'],
    [ShoppingBag, 'Compras'],
];

export default function About({ settings }: Props) {
    return (
        <PublicLayout settings={settings}>
            <Head title="Quem Somos" />
            <section className="bg-blue-50">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-blue">Institucional</p>
                    <h1 className="mt-2 text-4xl font-black text-slate-950">Quem Somos</h1>
                    <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">A ANASEG representa os Analistas do Seguro Social, promovendo valorizacao profissional, fortalecimento institucional e defesa qualificada de uma carreira essencial a seguridade social brasileira.</p>
                </div>
            </section>

            <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
                {pillars.map((item) => (
                    <div key={item} className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                        <CheckCircle2 className="h-8 w-8 text-anaseg-green" />
                        <p className="mt-4 font-semibold leading-7 text-slate-800">{item}</p>
                    </div>
                ))}
            </section>

            <section className="border-y border-slate-100 bg-slate-50">
                <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.95fr_1fr] lg:px-8">
                    <div className="relative min-h-[420px] overflow-hidden rounded-md bg-anaseg-blue shadow-sm">
                        <img src="/images/anaseg-affiliation-cta.png" alt="Associados ANASEG em ambiente institucional" className="absolute inset-0 h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-tr from-anaseg-blue via-anaseg-blue/78 to-anaseg-green/30" />
                        <div className="relative flex h-full min-h-[420px] flex-col justify-between p-6 text-white sm:p-8">
                            <div>
                                <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-gold">ANASEG Club</p>
                                <h2 className="mt-3 max-w-sm text-4xl font-black leading-tight">Clube de beneficios para associados</h2>
                            </div>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {clubHighlights.map(([Icon, label]) => (
                                    <div key={label as string} className="rounded-md border border-white/20 bg-white/95 p-4 text-slate-950 shadow-sm">
                                        <Icon className="h-6 w-6 text-anaseg-blue" />
                                        <p className="mt-3 text-sm font-black">{label as string}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-black uppercase text-anaseg-blue">
                            <BadgePercent className="h-4 w-4" /> Mais vantagens todos os meses
                        </div>
                        <h2 className="mt-5 text-3xl font-black leading-tight text-slate-950">Economia, cashback e beneficios em uma pagina exclusiva.</h2>
                        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">O ANASEG Club conecta associados a descontos em lojas, drogarias, turismo, educacao, lazer e servicos, seguindo a identidade institucional do portal e com acesso direto ao clube de vantagens.</p>
                        <div className="mt-7 grid gap-4 sm:grid-cols-3">
                            <div>
                                <p className="text-3xl font-black text-anaseg-blue">25.000+</p>
                                <p className="text-sm font-semibold text-slate-500">lojas</p>
                            </div>
                            <div>
                                <p className="text-3xl font-black text-anaseg-blue">2.500</p>
                                <p className="text-sm font-semibold text-slate-500">parcerias</p>
                            </div>
                            <div>
                                <p className="text-3xl font-black text-anaseg-blue">app</p>
                                <p className="text-sm font-semibold text-slate-500">na palma da mao</p>
                            </div>
                        </div>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Button href={route('club')} icon={<ArrowRight className="h-4 w-4" />}>Conhecer o ANASEG Club</Button>
                            <Button href={route('affiliation.create')} variant="outline">Filie-se</Button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="rounded-md bg-anaseg-blue p-8 text-white">
                    <h2 className="text-2xl font-black">{settings.site_name ?? 'ANASEG'}</h2>
                    <p className="mt-3 max-w-3xl text-blue-50">A associacao nasceu para organizar a categoria nacionalmente, ampliar a capacidade de dialogo e defender uma previdencia publica mais segura, tecnica e eficiente.</p>
                    <div className="mt-6"><Button href={route('affiliation.create')} icon={<ArrowRight className="h-4 w-4" />}>Filie-se</Button></div>
                </div>
            </section>
        </PublicLayout>
    );
}
