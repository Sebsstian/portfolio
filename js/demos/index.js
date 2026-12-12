// Entry point for the interactive demos. Each [data-demo] block loads its
// module only when it approaches the viewport, so the first paint of the page
// never waits for the dashboard, the app or the 3D model.

import { el, currentLang, whenNear } from "./util.js";

const LOADERS = {
  dashboard: () => import("./dashboard.js").then((m) => m.mountDashboard),
  app: () => import("./app.js").then((m) => m.mountApp),
  scene: () => import("./scene.js").then((m) => m.mountScene),
};

const NEAR_MARGIN = "800px";

const FAILED = {
  es: "No se pudo cargar esta demo. Recarga la página para intentarlo de nuevo.",
  en: "This demo couldn't load. Reload the page to try again.",
};

const mount = async (root, load) => {
  root.setAttribute("aria-busy", "true");
  try {
    const start = await load();
    root.textContent = "";
    start(root);
    root.dataset.state = "ready";
  } catch (error) {
    root.textContent = "";
    root.dataset.state = "failed";
    el("p", { cls: "demo-failed", text: FAILED[currentLang()] }, root);
    // Keep the cause visible in devtools; the visitor sees the message above.
    console.error("Demo failed to mount:", root.dataset.demo, error);
  } finally {
    root.removeAttribute("aria-busy");
  }
};

document.querySelectorAll("[data-demo]").forEach((root) => {
  const load = LOADERS[root.dataset.demo];
  if (!load) return;
  whenNear(root, () => mount(root, load), NEAR_MARGIN);
});
