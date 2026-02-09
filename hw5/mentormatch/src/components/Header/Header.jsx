import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.siteHeader}>
      <div className="container">
        <div className={styles.inner}>
          <a className={styles.logo} href="#top">
            MentorMatch
          </a>

          <nav className={styles.nav} aria-label="Основная навигация">
            <a className={styles.link} href="#search">
              Менторы
            </a>
            <a className={styles.link} href="#how">
              Как это работает?
            </a>
            <a className={styles.link} href="#faq">
              Зачем мне быть ментором?
            </a>
          </nav>

          <button className={styles.loginBtn} type="button">
            Войти <span className={styles.icon}>↗</span>
          </button>
        </div>
      </div>
    </header>
  );
}
