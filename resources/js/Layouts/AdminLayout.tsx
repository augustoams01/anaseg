import Alert from '@/Components/Alert';
import ApplicationLogo from '@/Components/ApplicationLogo';
import { PageProps } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { FileText, LayoutDashboard, LogOut, Mail, Menu, Newspaper, UserCheck, UsersRound, X } from 'lucide-react';
import { PropsWithChildren, ReactNode, useState } from 'react';

type Props = PropsWithChildren<{ title: string; actions?: ReactNode }>;

export default function AdminLayout({ title, actions, children }: Props) {
    const { auth, flash } = usePage<PageProps>().props;
    const [open, setOpen] = useState(false);
    const user = auth.user;

    const allowed = (permission: string) => Boolean(user?.roles.includes('Super Administrador') || user?.permissions.includes(permission));
    const nav = [
        { label: 'Dashboard', href: route('admin.dashboard'), icon: LayoutDashboard, show: allowed('dashboard.admin.view'), active: route().current('admin.dashboard') },
        { label: 'Publicações', href: route('admin.publications.index'), icon: Newspaper, show: allowed('publications.view'), active: route().current('admin.publications.*') },
        { label: 'Contatos', href: route('admin.contacts.index'), icon: Mail, show: allowed('contacts.view'), active: route().current('admin.contacts.*') },
        { label: 'Associados', href: route('admin.members.index'), icon: UsersRound, show: allowed('users.view'), active: route().current('admin.members.*') },
        { label: 'Filiações', href: route('admin.affiliations.index'), icon: UserCheck, show: allowed('affiliations.view'), active: route().current('admin.affiliations.*') },
    ].filter((item) => item.show);

    const sidebar = (
        <aside className="flex h-full w-72 flex-col border-r border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-5 py-5">
                <Link href={route('home')} className="inline-flex" aria-label="ANASEG">
                    <ApplicationLogo className="h-12 w-auto max-w-[170px]" />
                </Link>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Painel Administrativo</p>
            </div>
            <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Administração">
                {nav.map((item) => {
                    const Icon = item.icon;
                    return (
                        <Link key={item.label} href={item.href} className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold ${item.active ? 'bg-blue-50 text-anaseg-blue' : 'text-slate-700 hover:bg-slate-50'}`}>
                            <Icon className="h-4 w-4" />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>
            <div className="border-t border-slate-200 p-4">
                <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
                <p className="break-all text-xs text-slate-500">{user?.email}</p>
                <Link href={route('logout')} method="post" as="button" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-anaseg-blue">
                    <LogOut className="h-4 w-4" />Sair
                </Link>
            </div>
        </aside>
    );

    return (
        <div className="min-h-screen bg-slate-100 text-slate-900">
            <div className="hidden lg:fixed lg:inset-y-0 lg:flex">{sidebar}</div>
            {open && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button className="absolute inset-0 bg-slate-900/50" onClick={() => setOpen(false)} aria-label="Fechar menu" />
                    <div className="relative h-full">{sidebar}</div>
                </div>
            )}
            <div className="lg:pl-72">
                <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
                    <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                        <button type="button" onClick={() => setOpen(!open)} className="rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Abrir menu">
                            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                        <div>
                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500"><FileText className="h-3.5 w-3.5" />ANASEG</div>
                            <h1 className="text-xl font-bold text-slate-950">{title}</h1>
                        </div>
                        <div className="flex items-center gap-2">{actions}</div>
                    </div>
                </header>
                <main className="px-4 py-6 sm:px-6 lg:px-8">
                    <Alert message={flash.success} />
                    <Alert type="error" message={flash.error} />
                    {children}
                </main>
            </div>
        </div>
    );
}