import EmptyState from '@/Components/EmptyState';
import MemberLayout from '@/Layouts/MemberLayout';
import { Head } from '@inertiajs/react';

export default function Page() {
    return (
        <MemberLayout title="Documentos">
            <Head title="Documentos" />
            <EmptyState title="Documentos" description="Documentos protegidos por permissão aparecerão aqui quando o módulo for administrado." />
        </MemberLayout>
    );
}