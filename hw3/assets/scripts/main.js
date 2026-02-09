import { mentors } from "./data/mentors.js";
import { renderMentors } from "./ui/renderMentors.js";
import { applyFilters, readFilterState } from "./ui/filters.js";
import { initFaqAccordion } from "./ui/faq.js";
import {
  saveFilterState,
  loadFilterState,
  clearFilterState,
} from "./storage/filterStorage.js";

function initMentorSearch() {
  const form = document.querySelector(".search-form");
  const input = document.querySelector(".search-form__input");
  const filters = Array.from(document.querySelectorAll(".filter"));
  const grid = document.querySelector(".mentor-grid");

  if (!form || !input || !grid) return;

  //восстанавливаем состояние поиска и фильтров из localStorage
  const saved = loadFilterState();
  if (saved) {
    if (typeof saved.query === "string") {
      input.value = saved.query;
    }

    if (saved.filters && typeof saved.filters === "object") {
      filters.forEach((sel) => {
        if (!sel.name) return;
        const v = saved.filters[sel.name];
        if (typeof v === "string") {
          sel.value = v;
        }
      });
    }
  }

  function update() {
    const state = readFilterState({ inputEl: input, filtersEls: filters });
    const filtered = applyFilters(mentors, state);
    // сохраняем текущее состояние в localStorage
    saveFilterState({
      query: input.value,
      filters: Object.fromEntries(
        filters.filter((s) => s.name).map((s) => [s.name, s.value]),
      ),
    });
    renderMentors(grid, filtered);
  }

  update();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    update();
  });

  input.addEventListener("input", update);

  filters.forEach((sel) => {
    sel.addEventListener("change", update);
  });

  const resetBtn = document.querySelector("#resetFilters");

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      input.value = "";
      filters.forEach((sel) => {
        sel.selectedIndex = 0;
      });
      clearFilterState();
      update();
    });
  }
}

function initFaq() {
  const faq = document.querySelector(".faq");
  if (!faq) return;
  initFaqAccordion(faq);
}

initMentorSearch();
initFaq();
