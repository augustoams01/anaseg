import EmptyState from '@/Components/EmptyState';
import MemberLayout from '@/Layouts/MemberLayout';
import { Head } from '@inertiajs/react';

export default function Page() {
    return (
        <MemberLayout title="Avaliações">
            <Head title="Avaliações" />
            <EmptyState title="Avaliações" description="Avaliações disponíveis aparecerão aqui conforme período e audiência configurados." />
        </MemberLayout>
    );
}