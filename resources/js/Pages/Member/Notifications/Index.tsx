import EmptyState from '@/Components/EmptyState';
import MemberLayout from '@/Layouts/MemberLayout';
import { Head } from '@inertiajs/react';

export default function Page() {
    return (
        <MemberLayout title="Notificações">
            <Head title="Notificações" />
            <EmptyState title="Notificações" description="Notificações pessoais aparecerão aqui quando houver eventos associados à sua conta." />
        </MemberLayout>
    );
}