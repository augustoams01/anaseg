import { Link } from '@inertiajs/react';
import { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: string;
    variant?: Variant;
    icon?: ReactNode;
};

const variants: Record<Variant, string> = {
    primary: 'border-anaseg-gold bg-anaseg-gold text-white hover:bg-[#c98418] focus:ring-anaseg-gold',
    secondary: 'border-anaseg-blue bg-anaseg-blue text-white hover:bg-[#00458d] focus:ring-anaseg-blue',
    outline: 'border-anaseg-gold bg-white text-anaseg-gold hover:bg-[#fff7e8] focus:ring-anaseg-gold',
    ghost: 'border-transparent bg-transparent text-anaseg-blue hover:bg-blue-50 focus:ring-anaseg-blue',
    danger: 'border-red-600 bg-red-600 text-white hover:bg-red-700 focus:ring-red-600',
};

export default function Button({
    href,
    variant = 'primary',
    icon,
    children,
    className = '',
    disabled,
    ...props
}: Props) {
    const classes = [
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        className,
    ].filter(Boolean).join(' ');

    if (href) {
        return (
            <Link href={href} className={classes}>
                {icon}
                <span>{children}</span>
            </Link>
        );
    }

    return (
        <button {...props} disabled={disabled} className={classes}>
            {icon}
            <span>{children}</span>
        </button>
    );
}