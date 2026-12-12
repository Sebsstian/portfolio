// "Ideas de mejora" canvas-app demo inside a phone frame: gallery, validated
// form, weighted rubric, savings estimate and tracking with simulated notices.
// Fictional data; anything the visitor types stays in memory and is rendered
// with textContent only.

import { el, currentLang, onLangChange, formatNumber, formatClp, formatPct } from "./util.js";

const COST_PER_HOUR = 7500; // CLP, fictional
const MONTHS_PER_YEAR = 12;
const APPROVAL_THRESHOLD = 70;
const RUBRIC_DEFAULT = 3;
const RUBRIC_MAX = 5;
const TOAST_MS = 2800;
const TITLE_MIN = 8;
const TITLE_MAX = 60;
const PROBLEM_MIN = 20;
const HOURS_MIN = 1;
const HOURS_MAX = 400;

const CRITERIA = [
  { key: "impact", weight: 0.35 },
  { key: "feasibility", weight: 0.3 },
  { key: "reach", weight: 0.2 },
  { key: "safety", weight: 0.15 },
];
const SCREENS = ["inicio", "nueva", "evaluar", "ahorro", "seguimiento"];
const FILTERS = ["all", "review", "approved", "building", "done"];
const TRACK = ["sent", "review", "approved", "building", "done"];
const STATUS_GLYPH = { review: "○", approved: "◐", building: "◑", done: "●" };
const AREAS = {
  ops: { es: "Operaciones", en: "Operations" },
  log: { es: "Logística", en: "Logistics" },
  people: { es: "Personas", en: "People" },
  adm: { es: "Administración", en: "Administration" },
  mnt: { es: "Mantenimiento", en: "Maintenance" },
};

const SEED_IDEAS = [
  {
    id: 1,
    title: { es: "Checklist digital para la entrega de turno", en: "Digital checklist for shift handover" },
    area: "ops", author: "Camila R.", status: "done", hours: 32, realHours: 36,
    rubric: { impact: 5, feasibility: 4, reach: 4, safety: 3 },
    log: [["sent", "08:41"], ["review", "10:05"], ["approved", "10:06"], ["building", "11:30"], ["done", "16:12"]],
  },
  {
    id: 2,
    title: { es: "Plantilla única para solicitudes de compra", en: "Single template for purchase requests" },
    area: "adm", author: "Diego M.", status: "approved", hours: 18,
    rubric: { impact: 4, feasibility: 4, reach: 3, safety: 3 },
    log: [["sent", "09:12"], ["review", "11:40"], ["approved", "11:41"]],
  },
  {
    id: 3,
    title: { es: "Reubicar insumos de alta rotación junto a la línea", en: "Move fast-moving supplies next to the line" },
    area: "log", author: "Josefa T.", status: "review", hours: 40, rubric: null,
    log: [["sent", "10:27"]],
  },
  {
    id: 4,
    title: { es: "Recordatorio automático de capacitaciones por vencer", en: "Automatic reminder for expiring trainings" },
    area: "people", author: "Tomás A.", status: "building", hours: 12, realHours: 12,
    rubric: { impact: 4, feasibility: 5, reach: 4, safety: 4 },
    log: [["sent", "08:03"], ["review", "09:20"], ["approved", "09:21"], ["building", "14:48"]],
  },
  {
    id: 5,
    title: { es: "Etiquetas QR en herramientas compartidas", en: "QR labels on shared tools" },
    area: "mnt", author: "Antonia V.", status: "review", hours: 9, rubric: null,
    log: [["sent", "12:15"]],
  },
];

const STR = {
  es: {
    appName: "Ideas de mejora",
    stepsLabel: "Pantallas de la app",
    screens: { inicio: "Galería", nueva: "Nueva idea", evaluar: "Evaluación", ahorro: "Ahorro", seguimiento: "Seguimiento" },
    stepDesc: {
      inicio: "Búsqueda y filtro por estado sobre la lista de ideas.",
      nueva: "Formulario que valida cada campo antes de guardar.",
      evaluar: "Rúbrica ficticia ponderada con el puntaje calculado en vivo.",
      ahorro: "Horas-hombre y pesos, estimados y reales.",
      seguimiento: "Estados de la idea y avisos simulados.",
    },
    back: "Volver",
    search: "Buscar idea",
    filterLabel: "Filtrar por estado",
    filters: { all: "Todas", review: "En evaluación", approved: "Aprobadas", building: "En curso", done: "Implementadas" },
    status: { review: "En evaluación", approved: "Aprobada", building: "En implementación", done: "Implementada" },
    pts: "pts",
    emptyList: "No hay ideas con ese filtro.",
    newIdea: "Nueva idea",
    form: {
      title: "Título",
      titleHint: `Entre ${TITLE_MIN} y ${TITLE_MAX} caracteres`,
      area: "Área",
      problem: "¿Qué problema resuelve?",
      problemHint: `Mínimo ${PROBLEM_MIN} caracteres`,
      proposal: "Propuesta (opcional)",
      hours: "Horas-hombre que ahorra al mes",
      submit: "Enviar idea",
      cancel: "Cancelar",
      invalid: "Revisa los campos marcados",
      errors: {
        title: `Escribe un título de ${TITLE_MIN} a ${TITLE_MAX} caracteres.`,
        problem: `Describe el problema con al menos ${PROBLEM_MIN} caracteres.`,
        hours: `Ingresa un número entero entre ${HOURS_MIN} y ${HOURS_MAX}.`,
      },
    },
    evalNone: "No quedan ideas por evaluar.",
    criteria: { impact: "Impacto", feasibility: "Factibilidad", reach: "Alcance", safety: "Seguridad" },
    weight: "peso",
    score: "Puntaje",
    threshold: `En esta demo se aprueba con ${APPROVAL_THRESHOLD} puntos o más`,
    approve: "Aprobar",
    giveBack: "Devolver con comentarios",
    savingsNone: "No hay ideas aprobadas todavía.",
    hoursMonth: "Horas-hombre al mes",
    costHour: "Costo hora-hombre (ficticio)",
    hoursYear: "Horas-hombre al año",
    clpYear: "Ahorro anual estimado",
    realTitle: "Ahorro observado en un mes ficticio",
    realHours: "Horas-hombre reales al mes",
    actualMonth: " de ahorro observado ese mes",
    deviation: "Desviación contra lo estimado",
    toBuilding: "Pasar a implementación",
    trackSteps: { sent: "Enviada", review: "Evaluada", approved: "Aprobada", building: "En implementación", done: "Implementada" },
    notices: "Avisos simulados",
    noticeText: {
      sent: "Aviso al comité evaluador",
      review: "Puntaje registrado en la lista",
      approved: "Aviso al autor y a su jefatura",
      building: "Tarea creada para el responsable",
      done: "Seguimiento del ahorro real activado",
    },
    markDone: "Marcar como implementada",
    toasts: {
      sent: "Simulación · aviso enviado al comité evaluador",
      approved: "Simulación · aviso al autor y a su jefatura",
      givenBack: "Simulación · comentarios enviados al autor",
      building: "Simulación · tarea creada para el responsable",
      done: "Simulación · idea implementada · el ahorro real queda en seguimiento",
    },
    behind: "Detrás de la pantalla",
    fictional: "Datos ficticios",
  },
  en: {
    appName: "Improvement ideas",
    stepsLabel: "App screens",
    screens: { inicio: "Gallery", nueva: "New idea", evaluar: "Review", ahorro: "Savings", seguimiento: "Tracking" },
    stepDesc: {
      inicio: "Search and status filter over the list of ideas.",
      nueva: "A form that validates every field before saving.",
      evaluar: "Fictional weighted rubric with the score calculated live.",
      ahorro: "Labour hours and pesos, estimated and actual.",
      seguimiento: "Idea status and simulated notices.",
    },
    back: "Back",
    search: "Search ideas",
    filterLabel: "Filter by status",
    filters: { all: "All", review: "In review", approved: "Approved", building: "Ongoing", done: "Implemented" },
    status: { review: "In review", approved: "Approved", building: "Being implemented", done: "Implemented" },
    pts: "pts",
    emptyList: "No ideas match this filter.",
    newIdea: "New idea",
    form: {
      title: "Title",
      titleHint: `Between ${TITLE_MIN} and ${TITLE_MAX} characters`,
      area: "Area",
      problem: "What problem does it solve?",
      problemHint: `At least ${PROBLEM_MIN} characters`,
      proposal: "Proposal (optional)",
      hours: "Labour hours saved per month",
      submit: "Submit idea",
      cancel: "Cancel",
      invalid: "Check the highlighted fields",
      errors: {
        title: `Write a title of ${TITLE_MIN} to ${TITLE_MAX} characters.`,
        problem: `Describe the problem in at least ${PROBLEM_MIN} characters.`,
        hours: `Enter a whole number between ${HOURS_MIN} and ${HOURS_MAX}.`,
      },
    },
    evalNone: "No ideas left to review.",
    criteria: { impact: "Impact", feasibility: "Feasibility", reach: "Reach", safety: "Safety" },
    weight: "weight",
    score: "Score",
    threshold: `This demo approves scores of ${APPROVAL_THRESHOLD} points or more`,
    approve: "Approve",
    giveBack: "Return with comments",
    savingsNone: "No approved ideas yet.",
    hoursMonth: "Labour hours per month",
    costHour: "Cost per labour hour (fictional)",
    hoursYear: "Labour hours per year",
    clpYear: "Estimated yearly savings",
    realTitle: "Observed savings in a fictional month",
    realHours: "Actual labour hours per month",
    actualMonth: " saved in the observed month",
    deviation: "Deviation from the estimate",
    toBuilding: "Move to implementation",
    trackSteps: { sent: "Submitted", review: "Reviewed", approved: "Approved", building: "Being implemented", done: "Implemented" },
    notices: "Simulated notices",
    noticeText: {
      sent: "Notice to the review committee",
      review: "Score saved to the list",
      approved: "Notice to the author and their manager",
      building: "Task created for the owner",
      done: "Tracking of actual savings switched on",
    },
    markDone: "Mark as implemented",
    toasts: {
      sent: "Simulation · notice sent to the review committee",
      approved: "Simulation · notice to the author and their manager",
      givenBack: "Simulation · comments sent to the author",
      building: "Simulation · task created for the owner",
      done: "Simulation · idea implemented · actual savings are now tracked",
    },
    behind: "Behind the screen",
    fictional: "Fictional data",
  },
};

const SNIPPETS = {
  es: {
    inicio: ["Power Fx · Items de la galería", 'SortByColumns(\n    Filter(\n        Ideas,\n        txtBuscar.Text in Titulo,\n        varEstado = "Todas" || Estado.Value = varEstado\n    ),\n    "Modified", SortOrder.Descending\n)'],
    nueva: ["Power Fx · OnSelect de «Enviar»", 'If(\n    frmIdea.Valid,\n    SubmitForm(frmIdea),\n    Notify(\n        "Revisa los campos marcados",\n        NotificationType.Error\n    )\n)\n// Al crear el registro se dispara el flujo\n// «Aviso al comité evaluador»'],
    evaluar: ["Power Fx · puntaje de la rúbrica", "Round(\n    (sldImpacto.Value * 0.35\n     + sldFactibilidad.Value * 0.3\n     + sldAlcance.Value * 0.2\n     + sldSeguridad.Value * 0.15) / 5 * 100,\n    0\n)\n// btnAprobar.DisplayMode:\nIf(Value(lblPuntaje.Text) >= 70,\n   DisplayMode.Edit, DisplayMode.Disabled)"],
    ahorro: ["Power Fx · ahorro anual estimado", 'With(\n    { hhAnual: Value(txtHH.Text) * 12 },\n    Text(hhAnual * varCostoHH, "$ #,##0")\n)'],
    seguimiento: ["Power Automate · ejemplo de flujo", 'Cuando se modifica un elemento (Ideas)\n└─ Condición: Estado = "Aprobada"\n   ├─ Sí → Enviar correo al autor\n   │       y a su jefatura\n   │       Crear tarea para el responsable\n   └─ No → Terminar'],
  },
  en: {
    inicio: ["Power Fx · gallery Items", 'SortByColumns(\n    Filter(\n        Ideas,\n        txtSearch.Text in Title,\n        varStatus = "All" || Status.Value = varStatus\n    ),\n    "Modified", SortOrder.Descending\n)'],
    nueva: ["Power Fx · OnSelect of “Submit”", 'If(\n    frmIdea.Valid,\n    SubmitForm(frmIdea),\n    Notify(\n        "Check the highlighted fields",\n        NotificationType.Error\n    )\n)\n// Creating the record triggers the\n// “Notify review committee” flow'],
    evaluar: ["Power Fx · rubric score", "Round(\n    (sldImpact.Value * 0.35\n     + sldFeasibility.Value * 0.3\n     + sldReach.Value * 0.2\n     + sldSafety.Value * 0.15) / 5 * 100,\n    0\n)\n// btnApprove.DisplayMode:\nIf(Value(lblScore.Text) >= 70,\n   DisplayMode.Edit, DisplayMode.Disabled)"],
    ahorro: ["Power Fx · estimated yearly savings", 'With(\n    { hoursYear: Value(txtHours.Text) * 12 },\n    Text(hoursYear * varCostPerHour, "$ #,##0")\n)'],
    seguimiento: ["Simulation · notice flow", 'When an item is modified (Ideas)\n└─ Condition: Status = "Approved"\n   ├─ Yes → Email the author\n   │        and their manager\n   │        Create a task for the owner\n   └─ No  → Terminate'],
  },
};

const emptyDraft = () => ({ title: "", area: "ops", problem: "", proposal: "", hours: "" });

const scoreOf = (rubric) =>
  Math.round((CRITERIA.reduce((acc, c) => acc + rubric[c.key] * c.weight, 0) / RUBRIC_MAX) * 100);

const validateDraft = (draft) => {
  const title = draft.title.trim().length;
  const hours = Number(draft.hours);
  return {
    title: title >= TITLE_MIN && title <= TITLE_MAX,
    problem: draft.problem.trim().length >= PROBLEM_MIN,
    hours: draft.hours !== "" && Number.isInteger(hours) && hours >= HOURS_MIN && hours <= HOURS_MAX,
  };
};

const nowHHMM = () => new Date().toTimeString().slice(0, 5);

export const mountApp = (root) => {
  let ideas = SEED_IDEAS;
  let nextId = SEED_IDEAS.length + 1;
  let toastTimer = 0;
  const state = {
    screen: "inicio",
    filter: "all",
    query: "",
    selected: null,
    draft: emptyDraft(),
    touched: {},
    rubric: null,
  };
  const refs = {};

  const t = () => STR[currentLang()];
  const titleOf = (idea) => (typeof idea.title === "string" ? idea.title : idea.title[currentLang()]);
  const findIdea = (id) => ideas.find((idea) => idea.id === id);
  const updateIdea = (id, patch) => {
    ideas = ideas.map((idea) => (idea.id === id ? { ...idea, ...patch } : idea));
  };
  const withLog = (idea, key) => [...idea.log.filter(([k]) => k !== key), [key, nowHHMM()]];

  /* ----- Navigation ----- */

  const pickIdea = (screen) => {
    const current = findIdea(state.selected);
    const wanted = {
      evaluar: (idea) => idea.status === "review",
      ahorro: (idea) => idea.status !== "review",
      seguimiento: () => true,
    }[screen];
    if (!wanted) return null;
    if (current && wanted(current)) return current.id;
    const first = ideas.find(wanted);
    return first ? first.id : null;
  };

  const go = (screen, id) => {
    state.screen = screen;
    state.selected = id !== undefined ? id : pickIdea(screen);
    if (screen === "evaluar") {
      const idea = findIdea(state.selected);
      state.rubric = idea && idea.rubric
        ? { ...idea.rubric }
        : Object.fromEntries(CRITERIA.map((c) => [c.key, RUBRIC_DEFAULT]));
    }
    renderScreen();
  };

  const openIdea = (idea) => {
    const target = idea.status === "review" ? "evaluar" : idea.status === "approved" ? "ahorro" : "seguimiento";
    go(target, idea.id);
  };

  const toast = (message, tone = "ok") => {
    const node = refs.toast;
    node.textContent = message;
    node.dataset.tone = tone;
    node.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { node.hidden = true; }, TOAST_MS);
  };

  /* ----- Shell: steps, phone and code panel ----- */

  const buildShell = () => {
    const s = t();
    root.textContent = "";
    root.classList.add("app-demo");

    const steps = el("ol", { cls: "app-steps", attrs: { "aria-label": s.stepsLabel } }, root);
    refs.steps = SCREENS.map((screen, i) => {
      const item = el("li", {}, steps);
      const btn = el("button", { cls: "app-step", attrs: { type: "button", "data-screen": screen } }, item);
      el("span", { cls: "app-step-num", text: String(i + 1).padStart(2, "0") }, btn);
      const copy = el("span", { cls: "app-step-copy" }, btn);
      el("span", { cls: "app-step-title", text: s.screens[screen] }, copy);
      el("span", { cls: "app-step-desc", text: s.stepDesc[screen] }, copy);
      btn.addEventListener("click", () => go(screen));
      return btn;
    });

    const phone = el("div", { cls: "phone" }, root);
    const screen = el("div", { cls: "phone-screen" }, phone);
    const status = el("div", { cls: "app-statusbar", attrs: { "aria-hidden": "true" } }, screen);
    el("span", { text: "9:41" }, status);
    el("span", { cls: "app-statusbar-note", text: s.fictional }, status);
    refs.bar = el("div", { cls: "app-bar" }, screen);
    refs.body = el("div", { cls: "app-body" }, screen);
    refs.toast = el("p", { cls: "app-toast", attrs: { role: "status", "aria-live": "polite" } }, screen);
    refs.toast.hidden = true;

    const code = el("div", { cls: "app-code" }, root);
    const codeHead = el("p", { cls: "app-code-label" }, code);
    el("span", { text: s.behind }, codeHead);
    refs.codeKind = el("span", { cls: "app-code-kind" }, codeHead);
    refs.code = el("code", {}, el("pre", { cls: "code" }, code));
  };

  const renderBar = () => {
    const s = t();
    refs.bar.textContent = "";
    if (state.screen !== "inicio") {
      const back = el("button", { cls: "app-back", attrs: { type: "button", "aria-label": s.back } }, refs.bar);
      el("span", { text: "←", attrs: { "aria-hidden": "true" } }, back);
      back.addEventListener("click", () => go("inicio"));
    }
    el("p", { cls: "app-bar-title", text: state.screen === "inicio" ? s.appName : s.screens[state.screen] }, refs.bar);
  };

  const renderScreen = () => {
    const lang = currentLang();
    renderBar();
    refs.body.textContent = "";
    refs.body.scrollTop = 0;
    ({ inicio: renderHome, nueva: renderForm, evaluar: renderReview, ahorro: renderSavings, seguimiento: renderTracking })[state.screen](refs.body);
    refs.steps.forEach((btn) => {
      if (btn.dataset.screen === state.screen) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
    });
    const [kind, snippet] = SNIPPETS[lang][state.screen];
    refs.codeKind.textContent = kind;
    refs.code.textContent = snippet;
  };

  /* ----- Shared bits ----- */

  const statusLabel = (idea, parent) => {
    const label = el("span", { cls: `app-status app-status--${idea.status}` }, parent);
    el("span", { cls: "app-status-glyph", text: STATUS_GLYPH[idea.status], attrs: { "aria-hidden": "true" } }, label);
    el("span", { text: t().status[idea.status] }, label);
    return label;
  };

  const ideaHeader = (idea, parent) => {
    el("p", { cls: "app-kicker", text: `${AREAS[idea.area][currentLang()]} · ${idea.author}` }, parent);
    el("h4", { cls: "app-title", text: titleOf(idea) }, parent);
  };

  const emptyState = (message, parent) => {
    el("p", { cls: "app-empty", text: message }, parent);
    const btn = el("button", { cls: "app-secondary", text: t().screens.inicio, attrs: { type: "button" } }, parent);
    btn.addEventListener("click", () => go("inicio"));
  };

  /* ----- Screen 1: gallery ----- */

  const renderHome = (body) => {
    const s = t();
    const search = el("input", { cls: "app-input app-search", attrs: { type: "search", placeholder: s.search, "aria-label": s.search } }, body);
    search.value = state.query;

    const chips = el("div", { cls: "app-chips", attrs: { role: "group", "aria-label": s.filterLabel } }, body);
    const chipButtons = FILTERS.map((f) => {
      const chip = el("button", { cls: "app-chip", text: s.filters[f], attrs: { type: "button" } }, chips);
      chip.addEventListener("click", () => {
        state.filter = f;
        syncChips();
        drawList();
      });
      return chip;
    });
    const syncChips = () => chipButtons.forEach((chip, i) => chip.setAttribute("aria-pressed", String(FILTERS[i] === state.filter)));

    const list = el("ul", { cls: "app-list" }, body);
    const drawList = () => {
      list.textContent = "";
      const query = state.query.trim().toLocaleLowerCase();
      const visible = ideas.filter((idea) =>
        (state.filter === "all" || idea.status === state.filter) &&
        titleOf(idea).toLocaleLowerCase().includes(query)
      );
      if (visible.length === 0) {
        el("li", { cls: "app-empty", text: s.emptyList }, list);
        return;
      }
      visible.forEach((idea) => {
        const btn = el("button", { cls: "app-item", attrs: { type: "button" } }, el("li", {}, list));
        el("span", { cls: "app-item-title", text: titleOf(idea) }, btn);
        el("span", { cls: "app-item-meta", text: `${AREAS[idea.area][currentLang()]} · ${idea.author}` }, btn);
        const foot = el("span", { cls: "app-item-foot" }, btn);
        statusLabel(idea, foot);
        if (idea.rubric) el("span", { cls: "app-score", text: `${scoreOf(idea.rubric)} ${s.pts}` }, foot);
        btn.addEventListener("click", () => openIdea(idea));
      });
    };

    search.addEventListener("input", () => {
      state.query = search.value;
      drawList();
    });
    syncChips();
    drawList();

    const fab = el("button", { cls: "app-primary app-fab", text: `+ ${s.newIdea}`, attrs: { type: "button" } }, body);
    fab.addEventListener("click", () => go("nueva"));
  };

  /* ----- Screen 2: form ----- */

  const field = (form, key, label, control, hint) => {
    const wrap = el("div", { cls: "app-field" }, form);
    const id = `app-${key}`;
    el("label", { text: label, attrs: { for: id } }, wrap);
    control.id = id;
    wrap.appendChild(control);
    if (hint) el("p", { cls: "app-hint", text: hint }, wrap);
    const error = el("p", { cls: "app-error", attrs: { id: `${id}-error` } }, wrap);
    error.hidden = true;
    return { control, error };
  };

  const renderForm = (body) => {
    const s = t().form;
    const draft = state.draft;
    const form = el("form", { cls: "app-form", attrs: { novalidate: "" } }, body);

    const fields = {
      title: field(form, "title", s.title, el("input", { cls: "app-input", attrs: { type: "text", maxlength: String(TITLE_MAX), autocomplete: "off" } }), s.titleHint),
      area: field(form, "area", s.area, el("select", { cls: "app-input" })),
      problem: field(form, "problem", s.problem, el("textarea", { cls: "app-input", attrs: { rows: "3" } }), s.problemHint),
      proposal: field(form, "proposal", s.proposal, el("textarea", { cls: "app-input", attrs: { rows: "2" } })),
      hours: field(form, "hours", s.hours, el("input", { cls: "app-input", attrs: { type: "number", min: String(HOURS_MIN), max: String(HOURS_MAX), step: "1", inputmode: "numeric" } })),
    };
    Object.entries(AREAS).forEach(([id, names]) => el("option", { text: names[currentLang()], attrs: { value: id } }, fields.area.control));
    Object.entries(fields).forEach(([key, { control }]) => { control.value = draft[key]; });

    const showErrors = () => {
      const validity = validateDraft(state.draft);
      ["title", "problem", "hours"].forEach((key) => {
        const { control, error } = fields[key];
        const invalid = state.touched[key] && !validity[key];
        error.hidden = !invalid;
        error.textContent = invalid ? s.errors[key] : "";
        control.setAttribute("aria-invalid", String(Boolean(invalid)));
        if (invalid) control.setAttribute("aria-describedby", error.id);
        else control.removeAttribute("aria-describedby");
      });
      return validity;
    };

    Object.entries(fields).forEach(([key, { control }]) => {
      control.addEventListener("input", () => {
        state.draft = { ...state.draft, [key]: control.value };
        if (state.touched[key]) showErrors();
      });
      control.addEventListener("blur", () => {
        state.touched = { ...state.touched, [key]: true };
        showErrors();
      });
    });
    showErrors();

    const actions = el("div", { cls: "app-actions" }, form);
    el("button", { cls: "app-primary", text: s.submit, attrs: { type: "submit" } }, actions);
    const cancel = el("button", { cls: "app-secondary", text: s.cancel, attrs: { type: "button" } }, actions);
    cancel.addEventListener("click", () => go("inicio"));

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      state.touched = { title: true, problem: true, hours: true };
      const validity = showErrors();
      if (!Object.values(validity).every(Boolean)) {
        toast(s.invalid, "error");
        return;
      }
      const idea = {
        id: nextId,
        title: state.draft.title.trim(),
        area: state.draft.area,
        author: currentLang() === "es" ? "Tú" : "You",
        status: "review",
        hours: Number(state.draft.hours),
        rubric: null,
        log: [["sent", nowHHMM()]],
      };
      nextId += 1;
      ideas = [idea, ...ideas];
      state.draft = emptyDraft();
      state.touched = {};
      toast(t().toasts.sent);
      go("evaluar", idea.id);
    });
  };

  /* ----- Screen 3: rubric review ----- */

  const renderReview = (body) => {
    const s = t();
    const idea = findIdea(state.selected);
    if (!idea || idea.status !== "review") {
      emptyState(s.evalNone, body);
      return;
    }
    ideaHeader(idea, body);

    const box = el("div", { cls: "app-scorebox" }, body);
    const label = el("p", { cls: "app-scorebox-label", text: s.score }, box);
    const value = el("p", { cls: "app-scorebox-value" }, box);
    const meter = el("div", { cls: "app-meter", attrs: { "aria-hidden": "true" } }, box);
    const fill = el("span", { cls: "app-meter-fill" }, meter);
    el("span", { cls: "app-meter-mark" }, meter).style.left = `${APPROVAL_THRESHOLD}%`;
    el("p", { cls: "app-hint", text: s.threshold }, box);
    label.id = "app-score-label";

    CRITERIA.forEach((c) => {
      const row = el("label", { cls: "app-range" }, body);
      const head = el("span", { cls: "app-range-head" }, row);
      el("span", { text: s.criteria[c.key] }, head);
      el("span", { cls: "app-range-weight", text: `${s.weight} ${formatPct(c.weight * 100, currentLang(), 0)}` }, head);
      const input = el("input", { attrs: { type: "range", min: "1", max: String(RUBRIC_MAX), step: "1" } }, row);
      input.value = String(state.rubric[c.key]);
      const out = el("output", { cls: "app-range-value", text: String(state.rubric[c.key]) }, row);
      input.addEventListener("input", () => {
        state.rubric = { ...state.rubric, [c.key]: Number(input.value) };
        out.textContent = input.value;
        sync();
      });
    });

    const actions = el("div", { cls: "app-actions" }, body);
    const approve = el("button", { cls: "app-primary", text: s.approve, attrs: { type: "button" } }, actions);
    const giveBack = el("button", { cls: "app-secondary", text: s.giveBack, attrs: { type: "button" } }, actions);

    const sync = () => {
      const score = scoreOf(state.rubric);
      value.textContent = `${score}`;
      value.dataset.pass = String(score >= APPROVAL_THRESHOLD);
      fill.style.width = `${score}%`;
      approve.disabled = score < APPROVAL_THRESHOLD;
    };
    sync();

    approve.addEventListener("click", () => {
      const withReview = { ...idea, log: withLog(idea, "review") };
      updateIdea(idea.id, { status: "approved", rubric: { ...state.rubric }, log: withLog(withReview, "approved") });
      toast(t().toasts.approved);
      go("ahorro", idea.id);
    });
    giveBack.addEventListener("click", () => {
      toast(t().toasts.givenBack);
      go("inicio");
    });
  };

  /* ----- Screen 4: savings ----- */

  const renderSavings = (body) => {
    const s = t();
    const lang = currentLang();
    const idea = findIdea(state.selected);
    if (!idea || idea.status === "review") {
      emptyState(s.savingsNone, body);
      return;
    }
    ideaHeader(idea, body);
    statusLabel(idea, el("p", { cls: "app-status-line" }, body));

    const hoursField = el("label", { cls: "app-field" }, body);
    el("span", { text: s.hoursMonth }, hoursField);
    const hours = el("input", { cls: "app-input", attrs: { type: "number", min: String(HOURS_MIN), max: String(HOURS_MAX), step: "1", inputmode: "numeric" } }, hoursField);
    hours.value = String(idea.hours);
    el("p", { cls: "app-hint", text: `${s.costHour}: ${formatClp(COST_PER_HOUR, lang)}` }, body);

    const results = el("dl", { cls: "app-results" }, body);
    const resultRow = (term) => {
      const row = el("div", {}, results);
      el("dt", { text: term }, row);
      return el("dd", {}, row);
    };
    const yearHours = resultRow(s.hoursYear);
    const yearClp = resultRow(s.clpYear);

    let real = null;
    if (idea.status === "done") {
      const box = el("div", { cls: "app-real" }, body);
      el("p", { cls: "app-subhead", text: s.realTitle }, box);
      const row = el("label", { cls: "app-range" }, box);
      el("span", { cls: "app-range-head", text: s.realHours }, row);
      const input = el("input", { attrs: { type: "range", min: "0", step: "1" } }, row);
      const out = el("output", { cls: "app-range-value" }, row);
      const deviation = el("p", { cls: "app-deviation" }, box);
      const amount = el("strong", {}, box);
      el("span", { text: s.actualMonth }, box);
      real = { input, out, deviation, amount };
      input.addEventListener("input", () => {
        updateIdea(idea.id, { realHours: Number(input.value) });
        sync();
      });
    }

    const sync = () => {
      const current = findIdea(idea.id);
      const monthly = current.hours;
      yearHours.textContent = formatNumber(monthly * MONTHS_PER_YEAR, lang);
      yearClp.textContent = formatClp(monthly * MONTHS_PER_YEAR * COST_PER_HOUR, lang);
      if (!real) return;
      const actual = current.realHours ?? 0;
      real.input.max = String(Math.max(actual, monthly * 2));
      real.input.value = String(actual);
      real.out.textContent = formatNumber(actual, lang);
      real.amount.textContent = formatClp(actual * COST_PER_HOUR, lang);
      const diff = monthly ? ((actual - monthly) / monthly) * 100 : 0;
      const sign = diff > 0 ? "+" : diff < 0 ? "−" : "";
      real.deviation.textContent = `${s.deviation}: ${sign}${formatPct(Math.abs(diff), lang, 0)}`;
    };

    hours.addEventListener("input", () => {
      const value = Number(hours.value);
      if (!Number.isInteger(value) || value < HOURS_MIN || value > HOURS_MAX) return;
      updateIdea(idea.id, { hours: value });
      sync();
    });
    sync();

    if (idea.status === "approved") {
      const next = el("button", { cls: "app-primary", text: s.toBuilding, attrs: { type: "button" } }, el("div", { cls: "app-actions" }, body));
      next.addEventListener("click", () => {
        const current = findIdea(idea.id);
        updateIdea(idea.id, { status: "building", log: withLog(current, "building") });
        toast(t().toasts.building);
        go("seguimiento", idea.id);
      });
    }
  };

  /* ----- Screen 5: tracking ----- */

  const renderTracking = (body) => {
    const s = t();
    const idea = findIdea(state.selected);
    if (!idea) {
      emptyState(s.emptyList, body);
      return;
    }
    ideaHeader(idea, body);
    statusLabel(idea, el("p", { cls: "app-status-line" }, body));

    const reached = new Map(idea.log);
    const nextStep = TRACK.find((step) => !reached.has(step));
    const track = el("ol", { cls: "app-track" }, body);
    TRACK.forEach((step) => {
      const stage = reached.has(step) ? "done" : step === nextStep ? "current" : "pending";
      const item = el("li", { cls: `app-track-step is-${stage}` }, track);
      el("span", { cls: "app-track-name", text: s.trackSteps[step] }, item);
      el("span", { cls: "app-track-time", text: reached.get(step) || "—" }, item);
    });

    el("p", { cls: "app-subhead", text: s.notices }, body);
    const log = el("ul", { cls: "app-log" }, body);
    [...idea.log].reverse().forEach(([key, time]) => {
      const item = el("li", {}, log);
      el("span", { cls: "app-log-time", text: time }, item);
      el("span", { text: s.noticeText[key] }, item);
    });

    if (idea.status === "building") {
      const done = el("button", { cls: "app-primary", text: s.markDone, attrs: { type: "button" } }, el("div", { cls: "app-actions" }, body));
      done.addEventListener("click", () => {
        updateIdea(idea.id, { status: "done", log: withLog(findIdea(idea.id), "done") });
        toast(t().toasts.done);
        renderScreen();
      });
    }
  };

  const render = () => {
    buildShell();
    renderScreen();
  };

  render();
  onLangChange(render);
};
