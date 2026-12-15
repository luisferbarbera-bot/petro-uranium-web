// Bilingual ES/EN runtime (shared kit, copied into each demo).
// Markup: <x-es>Texto</x-es><x-en>Text</x-en>  → CSS hides the inactive language.
// Attributes: data-en-placeholder="…" / data-en-aria-label="…" / data-en-alt="…" / data-en-content (meta).
// Strings built in JS: t("es", "en").
const KEY = "demo-lang";
const ATTRS = ["placeholder", "aria-label", "alt", "title", "content"];
let current = "es";

export const lang = () => current;
export const t = (es, en) => (current === "en" ? en : es);

function swapAttrs(l) {
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    for (const a of ATTRS) {
      const en = el.getAttribute(`data-en-${a}`);
      if (en == null) continue;
      if (!el.hasAttribute(`data-es-${a}`)) el.setAttribute(`data-es-${a}`, el.getAttribute(a) ?? "");
      el.setAttribute(a, l === "en" ? en : el.getAttribute(`data-es-${a}`));
    }
  });
  const title = document.querySelector("meta[name='title-en']");
  if (title) {
    if (!document.documentElement.dataset.titleEs) document.documentElement.dataset.titleEs = document.title;
    document.title = l === "en" ? title.content : document.documentElement.dataset.titleEs;
  }
}

export function setLang(l) {
  current = l === "en" ? "en" : "es";
  document.documentElement.lang = current;
  swapAttrs(current);
  document.querySelectorAll("[data-set-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.setLang === current)));
  try { localStorage.setItem(KEY, current); } catch { /* storage blocked: still works for this visit */ }
  document.dispatchEvent(new CustomEvent("langchange", { detail: current }));
}

export function initI18n() {
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch { /* ignore */ }
  const fromUrl = new URLSearchParams(location.search).get("lang");
  setLang(fromUrl || saved || "es");
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-set-lang]");
    if (b) setLang(b.dataset.setLang);
  });
}
