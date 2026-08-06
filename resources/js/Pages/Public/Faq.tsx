import PublicLayout from '@/Layouts/PublicLayout';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { Head } from '@inertiajs/react';
import { ChevronDown } from 'lucide-react';

type Faq = { id: number; question: string; answer: string; category?: string | null };
type Props = { faqs: Faq[] };

export default function Faq({ faqs }: Props) {
    return (
        <PublicLayout>
            <Head title="FAQ" />
            <section className="bg-blue-50">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-anaseg-blue">Perguntas frequentes</p>
                    <h1 className="mt-2 text-4xl font-black text-slate-950">FAQ</h1>
                </div>
            </section>
            <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="space-y-3">
                    {faqs.map((faq) => (
                        <Disclosure key={faq.id} as="div" className="rounded-md border border-slate-200 bg-white shadow-sm">
                            {({ open }) => (
                                <>
                                    <DisclosureButton className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-slate-950">
                                        <span>{faq.question}</span>
                                        <ChevronDown className={`h-5 w-5 text-anaseg-blue transition ${open ? 'rotate-180' : ''}`} />
                                    </DisclosureButton>
                                    <DisclosurePanel className="border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-600">
                                        {faq.answer}
                                    </DisclosurePanel>
                                </>
                            )}
                        </Disclosure>
                    ))}
                </div>
            </section>
        </PublicLayout>
    );
}