import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <nav className={styles.nav} aria-label="Ссылки в подвале">
            <a className={styles.pill} href="#">
              Telegram
            </a>
            <a className={styles.pill} href="#">
              E-mail
            </a>
            <a className={styles.pill} href="#">
              Facebook
            </a>
          </nav>

          <a className={`${styles.pill} ${styles.wide}`} href="#">
            Политика в отношении персональных данных
          </a>

          <a className={`${styles.pill} ${styles.wide}`} href="#">
            Отказ от ответственности
          </a>

          <div className={styles.brand}>MentorMatch</div>
        </div>
      </div>
    </footer>
  );
}
