import EmptyState from '@/Components/EmptyState';
import MemberLayout from '@/Layouts/MemberLayout';
import { Head } from '@inertiajs/react';

export default function Page() {
    return (
        <MemberLayout title="Enquetes">
            <Head title="Enquetes" />
            <EmptyState title="Enquetes" description="Enquetes ativas para associados aparecerão aqui quando criadas pelo painel." />
        </MemberLayout>
    );
}