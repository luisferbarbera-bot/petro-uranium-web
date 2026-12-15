// Motion helpers (shared kit). Reveal-on-scroll, count-ups, visibility gating, reduced motion.
export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

// [data-reveal] gets .is-in once it enters the viewport. Children with [data-reveal-i] stagger via --i.
export function initReveal(root = document) {
  const els = root.querySelectorAll("[data-reveal]");
  if (reduced() || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

// Calls cb(true/false) as the element enters/leaves the screen (for loops that must pause off-screen).
export function onVisible(el, cb, margin = "100px") {
  if (!("IntersectionObserver" in window)) { cb(true); return () => {}; }
  const io = new IntersectionObserver(([en]) => cb(en.isIntersecting && !document.hidden), { rootMargin: margin });
  io.observe(el);
  const vis = () => cb(!document.hidden && el.getBoundingClientRect().bottom > 0 && el.getBoundingClientRect().top < innerHeight);
  document.addEventListener("visibilitychange", vis);
  return () => { io.disconnect(); document.removeEventListener("visibilitychange", vis); };
}

// rAF loop that only runs while the element is visible and motion is allowed. draw(t, dt).
export function loop(el, draw, { always = false } = {}) {
  let raf = 0, last = 0, on = false;
  const tick = (t) => { const dt = Math.min(64, t - (last || t)); last = t; draw(t, dt); raf = requestAnimationFrame(tick); };
  onVisible(el, (v) => {
    if (v && !on && (always || !reduced())) { on = true; last = 0; raf = requestAnimationFrame(tick); }
    else if (!v && on) { on = false; cancelAnimationFrame(raf); }
  });
  if (reduced() && !always) draw(0, 0);
}

// Count up [data-count] numbers when they appear. data-count="1250" data-decimals="1" data-prefix="$".
export function initCounters(root = document) {
  const fmt = (el, v) => {
    const d = +(el.dataset.decimals || 0);
    el.textContent = (el.dataset.prefix || "") + v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }) + (el.dataset.suffix || "");
  };
  const els = root.querySelectorAll("[data-count]");
  if (reduced() || !("IntersectionObserver" in window)) { els.forEach((el) => fmt(el, +el.dataset.count)); return; }
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      io.unobserve(en.target);
      const el = en.target, to = +el.dataset.count, t0 = performance.now(), dur = 1400;
      const step = (t) => { const k = Math.min(1, Math.max(0, (t - t0) / dur)); fmt(el, to * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }
  }, { threshold: 0.4 });
  els.forEach((el) => { fmt(el, 0); io.observe(el); });
}

// Seeded random (mulberry32) so visual layouts are stable between loads.
export function rng(seed = 1) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export const money = (v, d = 0) => "$" + Number(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
