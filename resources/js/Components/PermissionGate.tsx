import { PageProps } from '@/types';
import { usePage } from '@inertiajs/react';
import { ReactNode } from 'react';

type Props = {
    permission: string;
    children: ReactNode;
    fallback?: ReactNode;
};

export default function PermissionGate({ permission, children, fallback = null }: Props) {
    const user = usePage<PageProps>().props.auth.user;
    const allowed = Boolean(user?.roles.includes('Super Administrador') || user?.permissions.includes(permission));

    return <>{allowed ? children : fallback}</>;
}