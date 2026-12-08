import styles from './Button.module.css';

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...rest
}) {
  return (
    <button
      className={`${styles.btn} ${styles[variant] ?? styles.primary} ${styles[size] ?? styles.md} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
