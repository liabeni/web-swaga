import { useEffect, useState } from "react";
import { getRequests } from "../../api/requestsApi";
import styles from "./Requests.module.css";

export function Requests() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        setError("");
        setLoading(true);
        const data = await getRequests();
        // берём первые 6
        const first = data.slice(0, 6);
        if (isMounted) setItems(first);
      } catch (e) {
        if (isMounted) setError("Не удалось загрузить заявки. Попробуй позже.");
        console.warn(e);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    load();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className={styles.section}>
      <h3 className={styles.title}>Заявки на менторство (с сервера)</h3>

      {loading && <p className={styles.meta}>Загрузка…</p>}
      {error && <p className={styles.error}>{error}</p>}

      {!loading && !error && (
        <ul className={styles.list}>
          {items.map((it) => (
            <li key={it.id} className={styles.item}>
              <div className={styles.itemTitle}>{it.title}</div>
              <div className={styles.itemBody}>{it.body}</div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
