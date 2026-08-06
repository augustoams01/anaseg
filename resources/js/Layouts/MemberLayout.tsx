import Alert from '@/Components/Alert';
import ApplicationLogo from '@/Components/ApplicationLogo';
import { PageProps } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { Bell, FileText, Home, LogOut, MessageSquare, UserRound, Vote } from 'lucide-react';
import { PropsWithChildren, ReactNode } from 'react';

type Props = PropsWithChildren<{ title: string; actions?: ReactNode }>;

export default function MemberLayout({ title, actions, children }: Props) {
    const { auth, flash } = usePage<PageProps>().props;
    const nav = [
        ['Início', route('member.dashboard'), Home, route().current('member.dashboard')],
        ['Perfil', route('member.profile.edit'), UserRound, route().current('member.profile.*')],
        ['Publicações', route('member.publications.index'), FileText, route().current('member.publications.*')],
        ['Documentos', route('member.documents.index'), FileText, route().current('member.documents.*')],
        ['Enquetes', route('member.polls.index'), Vote, route().current('member.polls.*')],
        ['Fórum', route('member.forum.index'), MessageSquare, route().current('member.forum.*')],
        ['Notificações', route('member.notifications.index'), Bell, route().current('member.notifications.*')],
    ] as const;

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <header className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
                    <Link href={route('home')} className="inline-flex" aria-label="ANASEG">
                        <ApplicationLogo className="h-12 w-auto max-w-[170px]" />
                    </Link>
                    <div className="flex items-center gap-4 text-sm">
                        <span className="font-semibold text-slate-700">{auth.user?.name}</span>
                        <Link href={route('logout')} method="post" as="button" className="inline-flex items-center gap-2 font-semibold text-slate-600 hover:text-anaseg-blue"><LogOut className="h-4 w-4" />Sair</Link>
                    </div>
                </div>
                <nav className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-8" aria-label="Área do associado">
                    {nav.map(([label, href, Icon, active]) => (
                        <Link key={label} href={href} className={`inline-flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold ${active ? 'bg-blue-50 text-anaseg-blue' : 'text-slate-600 hover:bg-slate-100'}`}>
                            <Icon className="h-4 w-4" />{label}
                        </Link>
                    ))}
                </nav>
            </header>
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold text-slate-950">{title}</h1>
                    {actions}
                </div>
                <Alert message={flash.success} />
                <Alert type="error" message={flash.error} />
                {children}
            </main>
        </div>
    );
}