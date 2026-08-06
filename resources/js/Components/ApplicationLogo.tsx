import { ImgHTMLAttributes } from 'react';

type Props = ImgHTMLAttributes<HTMLImageElement>;

export default function ApplicationLogo({ className = '', alt = 'ANASEG', ...props }: Props) {
    return (
        <img
            {...props}
            src="/images/mini_logo-anaseg1.png"
            alt={alt}
            className={['object-contain', className].filter(Boolean).join(' ')}
        />
    );
}