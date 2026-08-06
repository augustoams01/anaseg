import EmptyState from '@/Components/EmptyState';
import MemberLayout from '@/Layouts/MemberLayout';
import { Head } from '@inertiajs/react';

export default function Page() {
    return (
        <MemberLayout title="Fórum">
            <Head title="Fórum" />
            <EmptyState title="Fórum" description="Categorias e tópicos do fórum aparecerão aqui quando o módulo de comunidade for ativado." />
        </MemberLayout>
    );
}