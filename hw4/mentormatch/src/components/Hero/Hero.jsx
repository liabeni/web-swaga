import styles from "./Hero.module.css";
import heroImage from "../../assets/hero.jpg";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.content}>
            <h1 className={styles.title}>
              Найди <span className={styles.accent}>своего ментора</span>
            </h1>

            <p className={styles.text}>
              Лучшие менторы на районе, чтобы помочь тебе расти и достигать
              целей
            </p>

            <button className={styles.button}>Найти ментора</button>
          </div>

          <div className={styles.media}>
            <img
              src={heroImage}
              alt="Люди обсуждают работу за ноутбуком"
              className={styles.image}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
