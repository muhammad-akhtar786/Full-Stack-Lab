import styles from "./Footer.module.css";

const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        &copy; {currentYear} Air University Islamabad — Developer Profiles Lab
      </p>
    </footer>
  );
}

export default Footer;
