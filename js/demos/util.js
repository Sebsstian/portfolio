// Helpers shared by the interactive demos. Plain ES module, no dependencies.
// Every demo works on fictional data generated here, never on real records.

export const SVG_NS = "http://www.w3.org/2000/svg";

export const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const currentLang = () =>
  document.documentElement.lang === "en" ? "en" : "es";

// i18n.js dispatches "langchange" after swapping the static texts.
export const onLangChange = (fn) =>
  document.addEventListener("langchange", () => fn(currentLang()));

export const el = (tag, { cls, text, attrs } = {}, parent) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  if (attrs) Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  if (parent) parent.appendChild(node);
  return node;
};

export const svgEl = (tag, attrs = {}, parent) => {
  const node = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
  if (parent) parent.appendChild(node);
  return node;
};

// Deterministic PRNG (mulberry32): the fictional data is identical on every visit.
export const seeded = (seed) => {
  let state = seed | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const LOCALES = { es: "es-CL", en: "en-US" };

export const formatNumber = (value, lang, digits = 0) =>
  new Intl.NumberFormat(LOCALES[lang], {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);

// Spanish writes "12,5 %" with a no-break space; English writes "12.5%".
export const formatPct = (value, lang, digits = 1) =>
  lang === "es"
    ? `${formatNumber(value, lang, digits)} %`
    : `${formatNumber(value, lang, digits)}%`;

export const formatClp = (value, lang) =>
  lang === "es"
    ? new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP" }).format(value)
    : `CLP ${formatNumber(value, "en")}`;

export const lerp = (a, b, t) => a + (b - a) * t;

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

// Runs onFrame(progress 0→1) for `duration` ms; returns a cancel function.
export const tween = (duration, onFrame, onDone) => {
  if (reducedMotion() || duration <= 0) {
    onFrame(1);
    if (onDone) onDone();
    return () => {};
  }
  let raf = 0;
  const start = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    onFrame(easeOutCubic(t));
    if (t < 1) raf = requestAnimationFrame(step);
    else if (onDone) onDone();
  };
  raf = requestAnimationFrame(step);
  return () => cancelAnimationFrame(raf);
};

// Calls back once, when `target` gets within `rootMargin` of the viewport.
export const whenNear = (target, callback, rootMargin = "300px") => {
  if (!("IntersectionObserver" in window)) {
    callback();
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      callback();
    },
    { rootMargin }
  );
  observer.observe(target);
};

// Re-runs `fn` when the element's width changes, at most once per frame.
export const onWidthChange = (target, fn) => {
  let lastWidth = target.clientWidth;
  let raf = 0;
  const observer = new ResizeObserver(() => {
    const width = target.clientWidth;
    if (width === lastWidth) return;
    lastWidth = width;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(fn);
  });
  observer.observe(target);
  return observer;
};
