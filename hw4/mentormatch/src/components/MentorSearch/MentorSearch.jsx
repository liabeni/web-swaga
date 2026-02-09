import { useMemo, useState } from "react";
import styles from "./MentorSearch.module.css";
import { mentors } from "../../data/mentors";

export function MentorSearch() {
  const [query, setQuery] = useState("");
  const [skill, setSkill] = useState("");
  const [format, setFormat] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return mentors.filter((m) => {
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q);

      const matchesSkill = !skill || m.skill === skill;
      const matchesFormat = !format || m.format === format;

      return matchesQuery && matchesSkill && matchesFormat;
    });
  }, [query, skill, format]);

  function handleSubmit(e) {
    e.preventDefault();
  }

  function handleReset() {
    setQuery("");
    setSkill("");
    setFormat("");
  }

  return (
    <section className={styles.section} id="search">
      <div className="container">
        <div className={styles.inner}>
          <h2 className={styles.title}>Поиск ментора</h2>

          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              className={styles.input}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Профессия, инструмент, имя ментора, или что угодно через запятую"
            />

            <button className={styles.primaryBtn} type="submit">
              Найти
            </button>

            <button className={styles.btn} type="button" onClick={handleReset}>
              Сбросить
            </button>
          </form>

          <div className={styles.filters}>
            <select
              className={styles.select}
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
            >
              <option value="">Скиллы</option>
              <option value="frontend">Frontend</option>
              <option value="backend">Backend</option>
              <option value="mobile">Mobile</option>
              <option value="devops">DevOps</option>
            </select>

            <select
              className={styles.select}
              value={format}
              onChange={(e) => setFormat(e.target.value)}
            >
              <option value="">Формат сессии</option>
              <option value="online">Онлайн</option>
              <option value="offline">Очно</option>
            </select>
          </div>

          <div className={styles.grid}>
            {filtered.length === 0 ? (
              <p className={styles.empty}>
                Ничего не найдено. Попробуйте изменить запрос или фильтры.
              </p>
            ) : (
              filtered.map((m) => (
                <article className={styles.card} key={m.id}>
                  <img className={styles.photo} src={m.photo} alt={m.name} />
                  <h3 className={styles.name}>{m.name}</h3>
                  <p className={styles.role}>{m.role}</p>
                  <p className={styles.price}>
                    {m.pricePerHour.toLocaleString("ru-RU")} ₽ / час
                  </p>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
