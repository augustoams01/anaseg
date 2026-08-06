import Alert from '@/Components/Alert';
import ApplicationLogo from '@/Components/ApplicationLogo';
import { PageProps } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { LogIn, Mail, Menu, Phone, Search, ShieldCheck, UserCircle, UserPlus, X } from 'lucide-react';
import { PropsWithChildren, useState } from 'react';

type Props = PropsWithChildren<{
    settings?: Record<string, string>;
}>;

function Logo() {
    return (
        <Link href={route('home')} className="inline-flex items-center" aria-label="ANASEG">
            <ApplicationLogo className="h-14 w-auto max-w-[190px]" />
        </Link>
    );
}

export default function PublicLayout({ children, settings = {} }: Props) {
    const { auth, flash } = usePage<PageProps>().props;
    const [open, setOpen] = useState(false);
    const user = auth.user;
    const canAccessAdmin = Boolean(user?.roles.includes('Super Administrador') || user?.permissions.includes('dashboard.admin.view'));
    const canAccessMember = Boolean(user?.roles.includes('Super Administrador') || (user?.roles.includes('Associado') && user?.status === 'active'));

    const nav = [
        ['Inicial', route('home'), route().current('home')],
        ['Institucional', route('about'), route().current('about') || route().current('boards.*')],
        ['ANASEG Club', route('club'), route().current('club')],
        ['Publicações', route('publications.index'), route().current('publications.*')],
        ['FAQs', route('faq'), route().current('faq')],
        ['Contato', route('contact.create'), route().current('contact.*')],
    ] as const;

    return (
        <div className="min-h-screen bg-white text-slate-900">
            <div className="bg-anaseg-blue text-white">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 lg:px-8">
                    <div className="flex flex-wrap items-center gap-4">
                        <span className="inline-flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" />{settings.email ?? 'contato@anaseg.org'}</span>
                        <span className="inline-flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" />{settings.phone ?? '(61) 98365-0102'}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        {!user ? (
                            <Link href={route('login')} className="inline-flex items-center gap-1 hover:underline"><LogIn className="h-3.5 w-3.5" />Login</Link>
                        ) : canAccessAdmin ? (
                            <Link href={route('admin.dashboard')} className="inline-flex items-center gap-1 hover:underline"><ShieldCheck className="h-3.5 w-3.5" />Painel</Link>
                        ) : canAccessMember ? (
                            <Link href={route('member.dashboard')} className="inline-flex items-center gap-1 hover:underline"><UserCircle className="h-3.5 w-3.5" />Área do associado</Link>
                        ) : (
                            <Link href={route('profile.edit')} className="inline-flex items-center gap-1 hover:underline"><UserCircle className="h-3.5 w-3.5" />Perfil</Link>
                        )}
                    </div>
                </div>
            </div>

            <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
                <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Logo />
                    <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
                        {nav.map(([label, href, active]) => (
                            <Link key={label} href={href} className={`text-sm font-semibold transition ${active ? 'text-anaseg-blue' : 'text-slate-600 hover:text-anaseg-blue'}`}>
                                {label}
                            </Link>
                        ))}
                    </nav>
                    <div className="hidden items-center gap-2 lg:flex">
                        <Link href={route('affiliation.create')} className="inline-flex min-h-11 items-center gap-2 rounded-md bg-anaseg-gold px-4 py-2 text-sm font-bold text-white hover:bg-[#c98418]">
                            <UserPlus className="h-4 w-4" />Filie-se
                        </Link>
                        <Link href={route('publications.index')} className="rounded-md p-2 text-slate-600 hover:bg-slate-100" aria-label="Pesquisar publicações">
                            <Search className="h-5 w-5" />
                        </Link>
                    </div>
                    <button type="button" onClick={() => setOpen(!open)} className="rounded-md p-2 text-slate-700 hover:bg-slate-100 lg:hidden" aria-label="Abrir menu">
                        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
                {open && (
                    <div className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden">
                        <div className="mx-auto grid max-w-7xl gap-2">
                            {nav.map(([label, href, active]) => (
                                <Link key={label} href={href} className={`rounded-md px-3 py-2 text-sm font-semibold ${active ? 'bg-blue-50 text-anaseg-blue' : 'text-slate-700'}`}>{label}</Link>
                            ))}
                            <Link href={route('affiliation.create')} className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-anaseg-gold px-4 py-2 text-sm font-bold text-white"><UserPlus className="h-4 w-4" />Filie-se</Link>
                        </div>
                    </div>
                )}
            </header>

            <main>
                <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
                    <Alert message={flash.success} />
                    <Alert type="error" message={flash.error} />
                    {flash.protocol && (
                        <div className="mb-5 rounded-md border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-900">
                            Protocolo: {flash.protocol}
                        </div>
                    )}
                </div>
                {children}
            </main>

            <footer className="border-t border-slate-200 bg-white text-slate-700">
                <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
                    <div>
                        <Logo />
                        <p className="mt-4 text-sm text-slate-600">Associação Nacional dos Analistas do Seguro Social.</p>
                        <p className="mt-3 text-xs text-slate-500">CNPJ: 57.504.597/0001-29</p>
                    </div>
                    <div>
                        <h2 className="text-sm font-bold uppercase tracking-wide text-anaseg-blue">Links rápidos</h2>
                        <div className="mt-3 grid gap-2 text-sm text-slate-600">
                            <Link href={route('about')}>Quem Somos</Link>
                            <Link href={route('club')}>ANASEG Club</Link>
                            <Link href={route('publications.index')}>Publicações</Link>
                            <Link href={route('faq')}>FAQ</Link>
                            <Link href={route('contact.create')}>Contato</Link>
                        </div>
                    </div>
                    <div>
                        <h2 className="text-sm font-bold uppercase tracking-wide text-anaseg-blue">Institucional</h2>
                        <div className="mt-3 grid gap-2 text-sm text-slate-600">
                            <Link href={route('boards.executive')}>Diretoria Executiva</Link>
                            <Link href={route('boards.fiscal')}>Conselho Fiscal</Link>
                            <Link href={route('privacy')}>Política de Privacidade</Link>
                            <Link href={route('terms')}>Termos de Uso</Link>
                        </div>
                    </div>
                    <div>
                        <h2 className="text-sm font-bold uppercase tracking-wide text-anaseg-blue">Atendimento</h2>
                        <p className="mt-3 text-sm text-slate-600">{settings.address ?? 'Brasília - DF'}</p>
                        <p className="mt-2 text-sm text-slate-600">{settings.office_hours ?? 'Segunda a sexta, 14h às 17h30'}</p>
                    </div>
                </div>
                <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-600">Todos os direitos reservados - ANASEG - 2024-2026</div>
            </footer>
        </div>
    );
}