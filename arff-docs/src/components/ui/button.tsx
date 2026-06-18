import React from 'react';
import clsx from 'clsx';
import styles from './button.module.css';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'default' | 'lg';
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: styles.primary,
  outline: styles.outline,
  ghost: styles.ghost,
};

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  default: styles.defaultSize,
  lg: styles.largeSize,
};

export function Button({
  className,
  variant = 'primary',
  size = 'default',
  ...props
}: ButtonProps): React.JSX.Element {
  return (
    <button
      className={clsx(
        styles.button,
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
