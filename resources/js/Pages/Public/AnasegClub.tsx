import Button from '@/Components/Button';
import PublicLayout from '@/Layouts/PublicLayout';
import { Head } from '@inertiajs/react';
import {
    ArrowRight,
    BadgePercent,
    BriefcaseBusiness,
    Car,
    CircleDollarSign,
    Download,
    GraduationCap,
    HeartPulse,
    Home,
    Mail,
    MapPin,
    Plane,
    QrCode,
    ShoppingBag,
    Smartphone,
    Sparkles,
    Ticket,
    Utensils,
    WalletCards,
} from 'lucide-react';
import { ReactNode } from 'react';

type Props = { settings: Record<string, string> };

type BenefitCard = {
    title: string;
    eyebrow: string;
    description: string;
    icon: typeof Ticket;
    highlight: string;
    partners: string[];
    tone: string;
};

const heroOffers = [
    ['Cinema', 'ate 50%', Ticket],
    ['Farmacias', 'ate 35%', HeartPulse],
    ['Turismo', 'condicoes exclusivas', Plane],
    ['Cashback', 'pontos Silium', CircleDollarSign],
];

const benefitCards: BenefitCard[] = [
    {
        title: 'Cinema e lazer',
        eyebrow: 'Entretenimento',
        description: 'Ingressos, combos e experiencias para aproveitar com a familia em grandes redes parceiras.',
        icon: Ticket,
        highlight: 'ate 50%',
        partners: ['Cinemark', 'Kinoplex', 'Cinepolis', 'Arcoplex'],
        tone: 'from-[#0a4f9f] to-[#072f63]',
    },
    {
        title: 'Drogarias e farmacias',
        eyebrow: 'Saude no dia a dia',
        description: 'Economia recorrente em medicamentos, perfumaria e itens essenciais para cuidado pessoal.',
        icon: HeartPulse,
        highlight: 'ate 35%',
        partners: ['Drogasil', 'Pague Menos', 'Droga Raia', 'Sao Paulo'],
        tone: 'from-[#0aa04a] to-[#036236]',
    },
    {
        title: 'Turismo e hospedagem',
        eyebrow: 'Viagens',
        description: 'Cotacoes personalizadas, diarias extras e descontos para planejar ferias, eventos e deslocamentos.',
        icon: Plane,
        highlight: 'condicoes especiais',
        partners: ['Clube Bancorbras', 'Zarpo', 'Companhias aereas'],
        tone: 'from-anaseg-gold to-[#b56e10]',
    },
];

const categories = [
    [HeartPulse, 'Saude', 'Farmacias, telemedicina, bem-estar e cuidado preventivo.'],
    [Plane, 'Turismo', 'Pacotes, hospedagens, passagens e beneficios para viajar melhor.'],
    [GraduationCap, 'Educacao', 'Cursos, idiomas, graduacao, pos e desenvolvimento profissional.'],
    [Home, 'Casa', 'Servicos, decoracao, manutencao e facilidades para a rotina.'],
    [ShoppingBag, 'Compras', 'Varejo, marketplaces, moda, eletronicos e ofertas recorrentes.'],
    [Utensils, 'Alimentacao', 'Restaurantes, delivery, mercados e conveniencia.'],
] as const;

const qrCells = [0, 1, 2, 4, 6, 7, 8, 10, 13, 15, 16, 18, 20, 22, 24, 26, 27, 29, 31, 34, 35, 37, 39, 40, 42, 44, 47, 48, 50, 52, 54, 55, 56, 58, 60, 62, 63];

export default function AnasegClub({ settings }: Props) {
    return (
        <PublicLayout settings={settings}>
            <Head>
                <title>ANASEG Club</title>
                <meta name="description" content="Clube de beneficios da ANASEG com descontos, cashback, app e vantagens para associados." />
            </Head>

            <section className="relative min-h-[560px] overflow-hidden bg-anaseg-blue">
                <img src="/images/anaseg-affiliation-cta.png" alt="Associados utilizando beneficios ANASEG Club" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-anaseg-blue via-anaseg-blue/88 to-anaseg-blue/30" />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent" />
                <div className="relative mx-auto grid min-h-[560px] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
                    <div className="max-w-2xl text-white">
                        <p className="text-xs font-black uppercase tracking-[0.24em] text-anaseg-gold">Clube de beneficios</p>
                        <h1 className="mt-3 text-4xl font-black leading-tight sm:text-6xl">ANASEG Club</h1>
                        <p className="mt-5 text-lg font-medium leading-8 text-blue-50">Uma vitrine de vantagens para associados: descontos em lojas, farmacias, cinema, turismo, educacao, servicos e cashback em compras selecionadas.</p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Button href="#beneficios" icon={<ArrowRight className="h-4 w-4" />}>Ver beneficios</Button>
                            <Button href="#app" variant="outline" icon={<Smartphone className="h-4 w-4" />}>Baixe o app</Button>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {heroOffers.map(([label, value, Icon]) => (
                            <div key={label as string} className="rounded-md border border-white/20 bg-white/95 p-5 shadow-xl backdrop-blur">
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-md bg-blue-50 text-anaseg-blue">
                                        <Icon className="h-6 w-6" />
                                    </div>
                                    <span className="rounded-full bg-anaseg-gold px-3 py-1 text-xs font-black uppercase text-white">{value as string}</span>
                                </div>
                                <p className="mt-5 text-lg font-black text-slate-950">{label as string}</p>
                                <p className="mt-1 text-sm leading-6 text-slate-600">Vantagens negociadas para a rotina do associado.</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="beneficios" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
                    <div>
                        <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-blue">Vitrine de vantagens</p>
                        <h2 className="mt-2 text-3xl font-black text-slate-950">Economize nas maiores redes parceiras</h2>
                    </div>
                    <div className="rounded-md border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-bold text-anaseg-blue">Mais de 2.500 parcerias ativas</div>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {benefitCards.map((item) => (
                        <article key={item.title} className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
                            <div className={`min-h-48 bg-gradient-to-br ${item.tone} p-6 text-white`}>
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <p className="text-xs font-black uppercase tracking-[0.2em] text-white/75">{item.eyebrow}</p>
                                        <h3 className="mt-3 text-2xl font-black">{item.title}</h3>
                                    </div>
                                    <item.icon className="h-9 w-9 shrink-0" />
                                </div>
                                <div className="mt-8 inline-flex rounded-full bg-white px-4 py-2 text-lg font-black text-anaseg-blue shadow-sm">{item.highlight}</div>
                            </div>
                            <div className="p-6">
                                <p className="text-sm leading-6 text-slate-600">{item.description}</p>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {item.partners.map((partner) => (
                                        <span key={partner} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-black uppercase text-slate-600">{partner}</span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="relative overflow-hidden bg-slate-50 py-16">
                <div className="absolute inset-x-0 top-0 h-40 bg-white" />
                <div className="relative mx-auto max-w-6xl rounded-md border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                    <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1fr]">
                        <div className="grid overflow-hidden rounded-md border border-slate-200 sm:grid-cols-2">
                            {categories.map(([Icon, title], index) => (
                                <div key={title} className={`flex min-h-32 items-center justify-center border-slate-200 p-5 ${index === 1 ? 'bg-anaseg-blue text-white' : 'bg-white text-slate-300'} ${index % 2 === 0 ? 'sm:border-r' : ''} ${index < 4 ? 'border-b' : ''}`}>
                                    <Icon className="h-9 w-9" />
                                </div>
                            ))}
                        </div>
                        <div className="text-center lg:text-left">
                            <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-gold">Categorias</p>
                            <h2 className="mt-2 text-3xl font-black text-anaseg-blue">Mais Turismo</h2>
                            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">Cotacoes personalizadas e super descontos nas principais companhias aereas, hoteis e clubes de viagem do Brasil.</p>
                            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                                {categories.slice(0, 4).map(([, title, text]) => (
                                    <div key={title} className="rounded-md bg-slate-50 p-4 text-left">
                                        <p className="font-black text-slate-950">{title}</p>
                                        <p className="mt-1 text-sm leading-5 text-slate-500">{text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative overflow-hidden bg-anaseg-blue py-20 text-white">
                <img src="/images/anaseg-hero.png" alt="Ambiente digital de atendimento" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-anaseg-blue/82" />
                <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                    <h2 className="mx-auto max-w-3xl text-4xl font-black leading-tight">O maior clube de vantagens da America Latina</h2>
                    <div className="mx-auto mt-8 grid max-w-3xl gap-px overflow-hidden rounded-md border border-white/40 bg-white/40 p-1 sm:grid-cols-2">
                        <Metric label="lojas" value="25.000+" />
                        <Metric label="parcerias" value="2.500" />
                    </div>
                    <p className="mt-8 text-xl font-semibold text-blue-50">Nenhum outro oferece tantas opcoes para economizar todos os meses.</p>
                </div>
            </section>

            <section className="bg-white py-16">
                <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
                    <div className="text-center lg:text-left">
                        <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-gold">Cashback</p>
                        <h2 className="mt-2 text-4xl font-black leading-tight text-anaseg-blue">Sistema de cashback</h2>
                        <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">Compre nas lojas parceiras e ganhe parte do seu dinheiro de volta em pontos Silium para usar em novas compras.</p>
                        <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
                            <Pill>pontos que valem dinheiro</Pill>
                            <Pill>ofertas atualizadas</Pill>
                            <Pill>uso simples pelo app</Pill>
                        </div>
                    </div>
                    <div className="relative min-h-[360px]">
                        <div className="absolute left-1/2 top-12 h-64 w-[420px] max-w-[86vw] -translate-x-1/2 rotate-[-9deg] rounded-md border-8 border-slate-800 bg-slate-100 shadow-2xl">
                            <div className="h-full rounded-sm bg-gradient-to-br from-[#2e92c7] to-anaseg-blue p-5 text-white">
                                <div className="mb-5 h-4 w-36 rounded-full bg-white/25" />
                                <div className="grid grid-cols-[0.6fr_1fr] gap-5">
                                    <div className="h-32 rounded-md bg-white/90" />
                                    <div className="space-y-3">
                                        <div className="h-4 rounded-full bg-white/60" />
                                        <div className="h-4 w-5/6 rounded-full bg-white/35" />
                                        <div className="h-4 w-4/6 rounded-full bg-white/35" />
                                        <ShoppingBag className="mt-5 h-16 w-16 text-white" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <DiscountBadge className="left-[8%] top-10 bg-anaseg-gold">7%</DiscountBadge>
                        <DiscountBadge className="right-[5%] top-0 bg-[#2e89bd]">10%</DiscountBadge>
                        <DiscountBadge className="bottom-8 left-[12%] bg-anaseg-gold">5%</DiscountBadge>
                    </div>
                </div>
            </section>

            <section id="app" className="bg-slate-50 py-16">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
                    <div className="text-center">
                        <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-blue">Aplicativo</p>
                        <h2 className="mt-2 text-3xl font-black text-slate-950">Baixe tambem o nosso app</h2>
                        <p className="mt-4 text-lg leading-8 text-slate-600">Tenha todos os beneficios na palma da mao.</p>
                        <div className="mx-auto mt-8 max-w-xs rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                            <p className="text-lg font-semibold text-slate-700">Selecione a plataforma desejada</p>
                            <div className="mt-5 grid gap-3">
                                <StoreBadge icon={<Smartphone className="h-5 w-5" />} title="Disponivel na" store="App Store" />
                                <StoreBadge icon={<Download className="h-5 w-5" />} title="Disponivel no" store="Google Play" />
                            </div>
                        </div>
                    </div>

                    <div className="mx-auto w-full max-w-sm">
                        <div className="rounded-[2.4rem] border-[10px] border-slate-900 bg-white p-8 shadow-2xl">
                            <div className="mx-auto mb-8 h-5 w-28 rounded-b-2xl bg-slate-900" />
                            <div className="mx-auto grid h-40 w-40 grid-cols-8 gap-1 rounded-md bg-white p-2">
                                {Array.from({ length: 64 }).map((_, index) => (
                                    <span key={index} className={qrCells.includes(index) ? 'bg-slate-950' : 'bg-white'} />
                                ))}
                            </div>
                            <div className="mt-8 flex justify-center text-anaseg-blue"><QrCode className="h-14 w-14" /></div>
                            <p className="mt-8 text-center text-sm font-black uppercase text-slate-900">Escaneie</p>
                            <p className="text-center text-sm font-bold uppercase text-anaseg-blue">para baixar</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white py-14">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-4 border-t border-slate-200 pt-10 text-sm text-slate-700">
                        <ContactLine icon={<Smartphone className="h-5 w-5" />}>(61) 99354-6881</ContactLine>
                        <ContactLine icon={<Mail className="h-5 w-5" />}>atendimento@temmaisvantagens.com.br</ContactLine>
                        <ContactLine icon={<BriefcaseBusiness className="h-5 w-5" />}>Horario de atendimento de segunda a sexta das 9h as 18h.</ContactLine>
                    </div>
                    <div className="mt-10 border-t border-slate-200 pt-8">
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Administrado por</p>
                        <p className="mt-2 text-3xl font-black tracking-tight text-slate-950">you hub</p>
                        <p className="mt-6 text-xs leading-6 text-slate-400">@2011/2026 Todos os direitos reservados. Uso exclusivo do ANASEG Club.</p>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}

function Metric({ value, label }: { value: string; label: string }) {
    return (
        <div className="bg-white px-8 py-8 text-anaseg-blue">
            <p className="text-4xl font-black">{value}</p>
            <p className="text-sm font-semibold text-slate-600">{label}</p>
        </div>
    );
}

function Pill({ children }: { children: ReactNode }) {
    return <span className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-black uppercase text-anaseg-blue">{children}</span>;
}

function DiscountBadge({ children, className }: { children: ReactNode; className: string }) {
    return <div className={`absolute flex h-20 w-20 items-center justify-center rounded-full text-2xl font-black text-white shadow-lg ${className}`}>{children}</div>;
}

function StoreBadge({ icon, title, store }: { icon: ReactNode; title: string; store: string }) {
    return (
        <a href="https://anasegclube.temmaisvantagens.com.br" target="_blank" rel="noreferrer" className="flex min-h-14 items-center gap-3 rounded-md bg-slate-950 px-4 py-2 text-left text-white transition hover:bg-anaseg-blue">
            {icon}
            <span>
                <span className="block text-xs font-semibold uppercase leading-none text-white/80">{title}</span>
                <span className="block text-lg font-black leading-tight">{store}</span>
            </span>
        </a>
    );
}

function ContactLine({ icon, children }: { icon: ReactNode; children: ReactNode }) {
    return (
        <div className="flex items-center gap-4">
            <span className="text-anaseg-blue">{icon}</span>
            <span>{children}</span>
        </div>
    );
}
