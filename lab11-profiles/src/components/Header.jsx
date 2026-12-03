import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Developer Profiles</h1>
      <p className={styles.subtitle}>
        CS-301L Full Stack Web Development — React Components, Props &amp; Styling
      </p>
    </header>
  );
}

export default Header;
