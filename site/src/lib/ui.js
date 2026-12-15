// Small UI helpers shared by the demos (copied into each project).
import { t, lang } from "./i18n.js";

// Mobile menu: [data-menu] button toggles the list it aria-controls. Escape closes and returns focus.
export function initMenu() {
  const btn = document.querySelector("[data-menu]");
  if (!btn) return;
  const list = document.getElementById(btn.getAttribute("aria-controls"));
  const set = (open) => { btn.setAttribute("aria-expanded", String(open)); list.classList.toggle("open", open); };
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  list.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && list.classList.contains("open")) { set(false); btn.focus(); } });
}

// Adds .scrolled to [data-nav] after `y` px.
export function stickyNav(y = 40) {
  const nav = document.querySelector("[data-nav]");
  if (!nav) return;
  const on = () => nav.classList.toggle("scrolled", scrollY > y);
  addEventListener("scroll", on, { passive: true }); on();
}

let toastEl, toastT;
export function toast(msg) {
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.className = "toast"; toastEl.setAttribute("role", "status"); toastEl.setAttribute("aria-live", "polite");
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = msg; toastEl.classList.add("on");
  clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("on"), 2600);
}

// [data-copy="text"] buttons copy to the clipboard (tel: links don't work inside previews/embeds).
export function initCopy() {
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copy]"); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copy); toast(t("Copiado (dato de ejemplo)", "Copied (example data)")); }
    catch { toast(b.dataset.copy); }
  });
}

// FAQPage JSON-LD from <details> in the active language. Questions/answers use <x-es>/<x-en>.
export function faqLD(sel = ".faq details", id = "faq-ld") {
  const el = document.getElementById(id); if (!el) return;
  const pick = (node) => (node.querySelector(`x-${lang()}`) || node).textContent.trim();
  const items = [...document.querySelectorAll(sel)].map((d) => ({
    "@type": "Question", name: pick(d.querySelector("summary")),
    acceptedAnswer: { "@type": "Answer", text: pick(d.querySelector("summary + *")) },
  }));
  el.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items });
}

// Simple required-field validation. Returns true when valid; marks aria-invalid and focuses the first bad field.
export function validate(form) {
  let first = null;
  form.querySelectorAll("[required]").forEach((el) => {
    const v = (el.value || "").trim();
    const bad = el.type === "checkbox" ? !el.checked : !v || (el.type === "email" && !/^\S+@\S+\.\S+$/.test(v)) || (el.pattern && !new RegExp(`^(?:${el.pattern})$`).test(v));
    el.setAttribute("aria-invalid", String(bad));
    if (bad && !first) first = el;
  });
  if (first) { first.focus(); toast(t("Revisa los campos marcados.", "Please check the highlighted fields.")); }
  return !first;
}
