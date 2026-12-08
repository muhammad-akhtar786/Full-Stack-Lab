import styles from './SearchInput.module.css';

export default function SearchInput({
  value,
  onChange,
  label,
  placeholder = '',
}) {
  return (
    <label className={styles.field}>
      {label && <span className={styles.label}>{label}</span>}
      <input
        type="text"
        className={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}
