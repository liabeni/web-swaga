import { useEffect, useState } from "react";
import { getRequests } from "../../api/requestsApi";
import { RequestForm } from "../RequestForm/RequestForm";
import styles from "./RequestsBoard.module.css";

export function RequestsBoard() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setError("");
        const data = await getRequests();
        setItems(data.slice(0, 6));
      } catch (e) {
        console.warn(e);
        setError("Не удалось загрузить заявки.");
      }
    }
    load();
  }, []);

  function handleCreated(created) {
    setItems((prev) => [created, ...prev]);
  }

  return (
    <section className={styles.wrap}>
      {error && <p className={styles.error}>{error}</p>}
      <RequestForm onCreated={handleCreated} />

      <div className={styles.listBox}>
        <h3 className={styles.title}>Заявки</h3>
        <ul className={styles.list}>
          {items.map((it) => (
            <li key={it.id} className={styles.item}>
              <strong>{it.title}</strong>
              <div className={styles.body}>{it.body}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
