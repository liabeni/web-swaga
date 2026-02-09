import { useState } from "react";
import styles from "./Faq.module.css";

const items = [
  {
    q: "Зачем вы это делаете?",
    a: "В современном мире специалистам часто нужно не просто совет, а поддержка опытного человека. MentorMatch помогает легко и быстро найти наставника, который поделится знаниями и опытом.",
  },
  {
    q: "Я записался к ментору. Что дальше?",
    a: "Отлично, ты на шаг ближе к цели! После отправки заявки ментор изучает запрос и принимает решение в течение 1–2 дней. Если ментор не подходит –– поможем подобрать другого.",
  },
  {
    q: "Сколько стоит менторство?",
    a: "Мы верим в сообщество, а не в коммерцию. Поэтому никаких навязанных пакетов –– только честный контакт между людьми. Цена зависит от эксперта, формата и длительности.",
  },
  {
    q: "Не нашёл подходящего ментора. Что делать?",
    a: "Не беда! Платформа растёт: каждый день появляются новые специалисты. А пока ты можешь расширить фильтры или оставить заявку –– мы поможем найти вариант.",
  },
  {
    q: "Как стать ментором?",
    a: "Всё просто: оставь заявку и расскажи о своём опыте. После модерации мы добавим тебя в список экспертов.",
  },
  {
    q: "У меня есть идея. Куда писать?",
    a: "Твои мысли для нас важны. Делись предложениями –– мы всегда рады обратной связи. Пиши нам на почту или в Telegram, и мы ответим.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  function toggle(i) {
    setOpenIndex((prev) => (prev === i ? null : i));
  }

  return (
    <section className={styles.section} id="faq">
      <div className="container">
        <div className={styles.inner}>
          <h2 className={styles.title}>Вопрос –– Ответ</h2>

          <div className={styles.list}>
            {items.map((it, i) => {
              const isOpen = openIndex === i;

              return (
                <article key={it.q} className={styles.item}>
                  <div
                    className={`${styles.answer} ${isOpen ? styles.answerOpen : ""}`}
                  >
                    <p className={styles.answerText}>{it.a}</p>
                  </div>

                  <button
                    className={styles.question}
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(i)}
                  >
                    {it.q}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
