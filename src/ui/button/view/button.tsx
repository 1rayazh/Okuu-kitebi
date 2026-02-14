import clsx from 'clsx';
import styles from './button.module.scss';
import type { ButtonProps } from '../types/types';

export const Button = ({
    children,
    variant = 'primary',
    leftIcon,
    rightIcon,
    disabled = false,
    onClick,
    as = 'button',
    href,
    className,
}: ButtonProps) => {
    const classNames = clsx(
        styles.button,
        styles[variant],
        {
            [styles.disabled]: disabled,
        },
        className
    );

    if (as === 'a') {
        return (
          <a
            href={href}
            className={classNames}
            aria-disabled={disabled}
            onClick={(e) => disabled && e.preventDefault()}
          >
            {leftIcon && <span className={styles.icon}>{leftIcon}</span>}
            {children}
            {rightIcon && <span className={styles.icon}>{rightIcon}</span>}
          </a>
        );
    }

    return (
      <button
        className={classNames}
        disabled={disabled}
        onClick={onClick}
      >
        {leftIcon && <span className={styles.icon}>{leftIcon}</span>}
        {children}
        {rightIcon && <span className={styles.icon}>{rightIcon}</span>}
      </button>
    );
};