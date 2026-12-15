import { initReveal, initCounters, loop, reduced } from "./lib/motion.js";
import { initMenu, stickyNav, validate, toast } from "./lib/ui.js";
import "./lib/base.css";

initReveal();
initCounters();
initMenu();
stickyNav(40);

// Rotator hero: words cycle; sr-only sentence carries the a11y text.
(() => {
  const words = [...document.querySelectorAll("[data-rotator] .rotator-word")];
  if (!words.length || reduced()) return;
  let i = 0;
  setInterval(() => {
    const cur = words[i];
    const next = words[(i + 1) % words.length];
    cur.classList.remove("is-on");
    cur.classList.add("is-out");
    setTimeout(() => cur.classList.remove("is-out"), 520);
    next.classList.add("is-on");
    i = (i + 1) % words.length;
  }, 3200);
})();

// Hero canvas: minimal live gauge (pressure needle sweep), paused off-screen.
(() => {
  const c = document.querySelector("[data-hero-gauge]");
  if (!c) return;
  const ctx = c.getContext("2d");
  const dpr = Math.min(2, devicePixelRatio || 1);
  const draw = (t) => {
    const w = c.clientWidth, h = c.clientHeight;
    if (c.width !== w * dpr) { c.width = w * dpr; c.height = h * dpr; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, R = w * 0.42;
    // arc track
    ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(255,255,255,.14)";
    ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI * 0.75, Math.PI * 2.25); ctx.stroke();
    // needle value: slow sine sweep 1400–2100 psig demo
    if (reduced()) return;
    const v = 0.5 + 0.42 * Math.sin(t / 2600);
    const a = Math.PI * 0.75 + v * Math.PI * 1.5;
    ctx.strokeStyle = "#d7263d";
    ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI * 0.75, a); ctx.stroke();
    // needle
    ctx.strokeStyle = "#f2f0ec"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * R * 0.82, cy + Math.sin(a) * R * 0.82); ctx.stroke();
    // hub + readout
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 7); ctx.fill();
    ctx.font = "500 14px 'IBM Plex Mono', monospace";
    ctx.fillStyle = "rgba(255,255,255,.75)";
    ctx.textAlign = "center";
    ctx.fillText(`${Math.round(1400 + v * 700)} psig · demo`, cx, cy + R * 0.55);
  };
  loop(c, draw);
})();

// Tech panel: demo readouts drifting around plausible values.
(() => {
  const p = document.querySelector("[data-gauges]");
  if (!p) return;
  const rows = {
    p: [1480, 2100], t: [120, 165], q: [820, 1450], g: [3.1, 5.8],
  };
  const cells = Object.fromEntries([...document.querySelectorAll("[data-ro]")].map((el) => [el.dataset.ro, el]));
  const fmt = { p: 0, t: 0, q: 0, g: 1 };
  const seed = { p: 0.3, t: 0.55, q: 0.2, g: 0.7 };
  const set = (t) => {
    for (const k of Object.keys(rows)) {
      const [lo, hi] = rows[k];
      const v = lo + (hi - lo) * (0.5 + 0.45 * Math.sin(t / (2600 + seed[k] * 900) + seed[k] * 9));
      if (cells[k]) cells[k].textContent = v.toFixed(fmt[k]);
    }
  };
  if (reduced()) { set(1000); return; }
  loop(p, (t) => set(t));
  // mini bars inside the gauges cell
  p.innerHTML = "";
  const keys = [["p", "PRESIÓN"], ["q", "ACEITE bpd"], ["t", "TEMP °F"]];
  for (const [k, label] of keys) {
    const bar = document.createElement("div");
    bar.className = "gbar";
    bar.innerHTML = `<span class="gbar-l">${label}</span><span class="gbar-t"><span class="gbar-f" data-gf="${k}"></span></span><span class="gbar-v num" data-gv="${k}">—</span>`;
    p.appendChild(bar);
  }
  const fill = document.createElement("style");
  fill.textContent = `.gbar{display:grid;grid-template-columns:1fr auto;gap:2px 8px;align-items:center}
  .gbar-l{font-family:var(--mono);font-size:.62rem;letter-spacing:.14em;color:var(--ink-dim)}
  .gbar-v{font-size:.78rem;color:var(--ember)}
  .gbar-t{grid-column:1/-1;height:6px;background:rgba(255,255,255,.08);border-radius:3px;overflow:hidden}
  .gbar-f{display:block;height:100%;width:40%;background:linear-gradient(90deg,var(--red),var(--ember));border-radius:3px;transition:width .6s cubic-bezier(.22,1,.36,1)}`;
  document.head.appendChild(fill);
  loop(p, (t) => {
    for (const k of Object.keys(rows)) {
      const [lo, hi] = rows[k];
      const v = lo + (hi - lo) * (0.5 + 0.45 * Math.sin(t / (2600 + seed[k] * 900) + seed[k] * 9));
      const gv = p.querySelector(`[data-gv="${k}"]`), gf = p.querySelector(`[data-gf="${k}"]`);
      if (gv) gv.textContent = v.toFixed(fmt[k]);
      if (gf) gf.style.width = `${((v - lo) / (hi - lo)) * 100}%`;
    }
  });
})();

// Form demo: validate, then confirm nothing was sent.
document.querySelector(".cform")?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validate(e.target)) return;
  e.target.reset();
  toast("Demo de propuesta: no se envió nada. El formulario se conectará al pasar a producción.");
});

// Privacy modal.
(() => {
  const dlg = document.querySelector("[data-modal-id='privacy']");
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-modal='privacy']")) dlg.showModal();
    if (e.target.closest("[data-close]") || e.target === dlg) dlg.close();
  });
})();
