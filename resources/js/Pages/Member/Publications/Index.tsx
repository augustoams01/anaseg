import EmptyState from '@/Components/EmptyState';
import MemberLayout from '@/Layouts/MemberLayout';
import { Head } from '@inertiajs/react';

export default function Page() {
    return (
        <MemberLayout title="Publicações exclusivas">
            <Head title="Publicações exclusivas" />
            <EmptyState title="Publicações exclusivas" description="Publicações restritas ao associado aparecerão aqui após cadastro no CMS." />
        </MemberLayout>
    );
}