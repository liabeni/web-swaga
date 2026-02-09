export function initFaqAccordion(rootEl) {
  const items = Array.from(rootEl.querySelectorAll(".faq-item"));

  items.forEach((item) => item.classList.remove("is-open"));

  items.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;

    btn.addEventListener("click", () => {
      item.classList.toggle("is-open");
    });
  });
}
