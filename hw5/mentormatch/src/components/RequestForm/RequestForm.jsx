import { useState } from "react";
import { createRequest } from "../../api/requestsApi";
import styles from "./RequestForm.module.css";

export function RequestForm({ onCreated }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    try {
      setStatus("sending");
      const created = await createRequest({
        title: title.trim(),
        body: body.trim(),
        userId: 1,
      });

      onCreated?.(created); // отдадим наверх, чтобы показать сразу в списке
      setTitle("");
      setBody("");
      setStatus("success");
      setTimeout(() => setStatus("idle"), 1500);
    } catch (e) {
      console.warn(e);
      setStatus("error");
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3 className={styles.title}>Оставить заявку</h3>

      <input
        className={styles.input}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Тема запроса"
      />

      <textarea
        className={styles.textarea}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Коротко опиши задачу"
        rows={4}
      />

      <button className={styles.button} disabled={status === "sending"}>
        {status === "sending" ? "Отправляем…" : "Отправить"}
      </button>

      {status === "success" && (
        <p className={styles.ok}>Готово! Заявка отправлена.</p>
      )}
      {status === "error" && (
        <p className={styles.err}>
          Ошибка отправки. Проверь интернет и попробуй снова.
        </p>
      )}
    </form>
  );
}
