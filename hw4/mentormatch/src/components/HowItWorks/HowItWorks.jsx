import styles from "./HowItWorks.module.css";

const steps = [
  {
    title: "Выбери ментора",
    text: "Просматривай анкеты специалистов, фильтруй по скиллам, опыту и цене.",
    variant: "a",
  },
  {
    title: "Опиши свою задачу",
    text: "Оставь запрос: что изучаешь, чем занимаешься и какой результат хочешь получить.",
    variant: "b",
  },
  {
    title: "Жди отклика",
    text: "Ментор изучит запрос и свяжется с тобой для согласования формата и времени.",
    variant: "c",
  },
  {
    title: "Потрясающий результат",
    text: "Проведи встречу с наставником, получи план действий и двигайся к цели.",
    variant: "d",
  },
];

export function HowItWorks() {
  return (
    <section className={styles.section} id="how">
      <div className="container">
        <div className={styles.inner}>
          <h2 className={styles.title}>Как это работает?</h2>

          <div className={styles.layout}>
            <svg
              className={styles.path}
              viewBox="0 0 1000 360"
              aria-hidden="true"
            >
              <path d="M 190 73 C 300 200, 420 100, 540 120 S 300 250, 350 300 S 600 150, 800 200" />
            </svg>

            {steps.map((s) => (
              <article
                key={s.title}
                className={`${styles.card} ${styles[`card_${s.variant}`]}`}
              >
                <h3 className={styles.cardTitle}>{s.title}</h3>
                <p className={styles.cardText}>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
