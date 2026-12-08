import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import styles from './Button.module.css';

interface ButtonProps extends Omit<ComponentPropsWithoutRef<'button'>, 'children'> {
  text?: string
  icon?: ReactNode
  variant?: 'primary' | 'secondary'
}

function Button({
  type = 'button',
  text,
  icon,
  variant = 'primary',
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={[styles.button, styles[variant], className].filter(Boolean).join(' ')}
    >
      {icon != null && <span className={styles.icon} aria-hidden="true">{icon}</span>}
      <span>{text}</span>
    </button>
  )
}

export default Button;
