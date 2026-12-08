import type {ComponentPropsWithoutRef, ReactNode} from 'react';
import styles from './Input.module.css';

interface InputProps extends Omit<ComponentPropsWithoutRef<'input'>, 'children'> {
    icon?: ReactNode
}

function Input({
    type = 'text',
    icon,
    className,
    ...rest
}: InputProps) {
    return (
        <div className={styles.wrapper}>
            {icon != null && (
                <span className={styles.icon} aria-hidden="true">
                    {icon}
                </span>
            )}

            <input
                {...rest}
                type={type}
                className={[styles.input, className].filter(Boolean).join(' ')}
            />
        </div>

    )
}

export default Input;
