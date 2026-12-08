import styles from './SearchBar.module.css';

/**
 * A CONTROLLED input: the parent owns the value (state) and passes it down.
 * Whenever the user types, onChange gives the parent the new text.
 */
function SearchBar({ value, onChange, label = 'Search', placeholder = 'Type to search...' }) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}</span>
      <input
        className={styles.input}
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export default SearchBar;
