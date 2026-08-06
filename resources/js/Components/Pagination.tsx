import { Link } from '@inertiajs/react';
import { Paginated } from '@/types';

type Props<T> = {
    data: Paginated<T>;
};

export default function Pagination<T>({ data }: Props<T>) {
    if (data.last_page <= 1) return null;

    return (
        <nav className="mt-6 flex flex-wrap items-center justify-between gap-3" aria-label="Paginação">
            <p className="text-sm text-slate-600">
                Mostrando {data.from ?? 0} a {data.to ?? 0} de {data.total}
            </p>
            <div className="flex flex-wrap gap-1">
                {data.links.map((link, index) => link.url ? (
                    <Link
                        key={`${link.label}-${index}`}
                        href={link.url}
                        className={`min-w-10 rounded-md border px-3 py-2 text-center text-sm ${link.active ? 'border-anaseg-blue bg-anaseg-blue text-white' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'}`}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    <span
                        key={`${link.label}-${index}`}
                        className="min-w-10 rounded-md border border-slate-100 bg-slate-50 px-3 py-2 text-center text-sm text-slate-400"
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ))}
            </div>
        </nav>
    );
}