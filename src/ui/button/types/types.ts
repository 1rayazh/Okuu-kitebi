import type { ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary';

export interface ButtonProps {
    children: ReactNode;

    variant?: ButtonVariant;

    leftIcon?: ReactNode;
    rightIcon?: ReactNode;

    disabled?: boolean;

    onClick?: () => void;

    as?: 'button' | 'a';
    href?: string;

    className?: string;
}
