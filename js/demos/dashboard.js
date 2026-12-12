// People Analytics report on fictional data: executive summary, onboarding
// follow-up and a measure glossary. Plain SVG + DOM, no chart library.

import {
  el,
  svgEl,
  formatNumber,
  formatPct,
  currentLang,
  onLangChange,
  tween,
  lerp,
  onWidthChange,
} from "./util.js";
import {
  TARGET_TURNOVER,
  TWEEN_MS,
  PERIODS,
  AREAS,
  MONTHS,
  COHORT,
  STATUS_ORDER,
  STATUS_ICON,
  STR,
  GLOSSARY,
  buildModel,
  cohortStatus,
  KPI_ORDER,
  UP_IS_GOOD,
  FLAT,
} from "./dashboard-data.js";

/* ---------- SVG helpers ---------- */

const niceMax = (value, step) => Math.max(step, Math.ceil(value / step) * step);

// Horizontal bar: 4px rounded data end, square at the baseline.
const barPath = (x, y, width, height) => {
  const r = Math.min(4, width, height / 2);
  return `M${x},${y}H${x + width - r}Q${x + width},${y} ${x + width},${y + r}V${y + height - r}Q${x + width},${y + height} ${x + width - r},${y + height}H${x}Z`;
};

const linePath = (points) =>
  points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join("");

/* ---------- Component ---------- */

export const mountDashboard = (root) => {
  const state = {
    page: "resumen",
    period: 12,
    area: "all",
    onlyFollow: false,
    tables: { line: false, bars: false },
  };
  let model = buildModel(state);
  let shown = model; // values currently on screen, the start point of the next tween
  let cancelTween = () => {};
  let resizeObserver = null;
  const refs = {};

  const t = () => STR[currentLang()];
  const areaName = (id) => AREAS.find((a) => a.id === id)[currentLang()];

  const formatKpi = (key, value) =>
    key === "headcount"
      ? formatNumber(Math.round(value), currentLang())
      : formatPct(value, currentLang(), 1);

  const formatDelta = (key, delta) => {
    const lang = currentLang();
    const arrow = delta > FLAT ? "▲" : delta < -FLAT ? "▼" : "■";
    const amount =
      key === "headcount"
        ? formatPct(Math.abs(delta), lang, 1)
        : `${formatNumber(Math.abs(delta), lang, 1)} ${t().pp}`;
    let tone = "neutral";
    if (UP_IS_GOOD[key] !== null && Math.abs(delta) > FLAT) {
      tone = delta > 0 === UP_IS_GOOD[key] ? "good" : "bad";
    }
    return { text: `${arrow} ${amount} ${t().vsPrev}`, tone };
  };

  /* ----- Skeleton (rebuilt on language change) ----- */

  const buildPageTabs = (bar) => {
    const s = t();
    const keys = Object.keys(s.pages);
    const pages = el("div", { cls: "dash-pages", attrs: { role: "tablist", "aria-label": s.pagesLabel } }, bar);
    refs.pageTabs = keys.map((key) => {
      const tab = el("button", {
        cls: "dash-page-tab",
        text: s.pages[key],
        attrs: { type: "button", role: "tab", "data-page": key },
      }, pages);
      tab.addEventListener("click", () => setPage(key));
      tab.addEventListener("keydown", (event) => {
        const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
        if (!step) return;
        event.preventDefault();
        const next = keys[(keys.indexOf(key) + step + keys.length) % keys.length];
        setPage(next);
        refs.pageTabs.find((x) => x.dataset.page === next).focus();
      });
      return tab;
    });
  };

  const buildFilters = () => {
    const s = t();
    const filters = el("div", { cls: "dash-filters" }, root);
    const periodGroup = el("div", { cls: "seg", attrs: { role: "group", "aria-label": s.period } }, filters);
    el("span", { cls: "seg-label", text: s.period, attrs: { "aria-hidden": "true" } }, periodGroup);
    refs.periodButtons = PERIODS.map((p) => {
      const btn = el("button", { cls: "seg-btn", text: s.periods[p], attrs: { type: "button" } }, periodGroup);
      btn.addEventListener("click", () => setFilter({ period: p }));
      return btn;
    });

    const areaLabel = el("label", { cls: "dash-select" }, filters);
    el("span", { text: s.area }, areaLabel);
    const select = el("select", {}, areaLabel);
    el("option", { text: s.allAreas, attrs: { value: "all" } }, select);
    AREAS.forEach((a) => el("option", { text: a[currentLang()], attrs: { value: a.id } }, select));
    select.value = state.area;
    select.addEventListener("change", () => setFilter({ area: select.value }));

    el("span", { cls: "dash-note", text: s.fictional }, filters);
    syncPeriodButtons();
  };

  const buildSkeleton = () => {
    const s = t();
    if (resizeObserver) resizeObserver.disconnect();
    root.textContent = "";
    root.classList.add("dash");

    const bar = el("div", { cls: "dash-bar" }, root);
    const title = el("p", { cls: "dash-title" }, bar);
    el("span", { cls: "dash-kicker", text: s.app }, title);
    refs.pageTitle = el("strong", {}, title);
    buildPageTabs(bar);
    buildFilters();

    refs.panels = {};
    Object.keys(s.pages).forEach((key) => {
      refs.panels[key] = el("div", { cls: "dash-panel", attrs: { role: "tabpanel", "data-panel": key } }, root);
    });

    buildSummary(refs.panels.resumen);
    buildOnboarding(refs.panels.induccion);
    buildGlossary(refs.panels.glosario);
    syncPage();
  };

  const buildSummary = (panel) => {
    const s = t();
    const kpis = el("div", { cls: "kpis" }, panel);
    refs.kpis = {};
    KPI_ORDER.forEach((key) => {
      const tile = el("div", { cls: "kpi" }, kpis);
      el("p", { cls: "kpi-label", text: s.kpi[key] }, tile);
      const value = el("p", { cls: "kpi-value" }, tile);
      const delta = el("p", { cls: "kpi-delta" }, tile);
      const spark = svgEl("svg", { class: "kpi-spark", viewBox: "0 0 100 28", preserveAspectRatio: "none", "aria-hidden": "true" }, tile);
      refs.kpis[key] = { value, delta, spark };
    });

    const charts = el("div", { cls: "dash-charts" }, panel);
    refs.line = buildChartCard(charts, "line", s.lineTitle, s.lineSub);
    refs.bars = buildChartCard(charts, "bars", s.barsTitle, s.barsSub);
    resizeObserver = onWidthChange(charts, () => drawCharts(shown));
  };

  const buildChartCard = (parent, key, title, subtitle) => {
    const card = el("figure", { cls: `chart chart--${key}` }, parent);
    const head = el("div", { cls: "chart-head" }, card);
    const titles = el("div", {}, head);
    el("figcaption", { cls: "chart-title", text: title }, titles);
    el("p", { cls: "chart-sub", text: subtitle }, titles);
    const toggle = el("button", { cls: "chart-toggle", attrs: { type: "button" } }, head);
    const syncToggle = () => {
      toggle.setAttribute("aria-pressed", String(state.tables[key]));
      toggle.textContent = state.tables[key] ? t().showChart : t().showTable;
    };
    syncToggle();
    toggle.addEventListener("click", () => {
      state.tables[key] = !state.tables[key];
      syncToggle();
      drawCharts(shown);
    });
    const legend = el("div", { cls: "chart-legend" }, card);
    const body = el("div", { cls: "chart-body" }, card);
    const tip = el("div", { cls: "viz-tip", attrs: { "aria-live": "polite" } }, card);
    tip.hidden = true;
    return { card, legend, body, tip };
  };

  /* ----- KPI tiles ----- */

  const drawSpark = (spark, values) => {
    spark.textContent = "";
    const min = Math.min(...values);
    const span = Math.max(...values) - min || 1;
    const points = values.map((v, i) => [(i / (values.length - 1)) * 96 + 2, 24 - ((v - min) / span) * 20]);
    svgEl("path", { class: "viz-spark", d: linePath(points), "vector-effect": "non-scaling-stroke" }, spark);
    // The sparkline stretches (preserveAspectRatio="none"): a round-capped
    // stub with a non-scaling stroke stays a circle where <circle> would not.
    const [lx, ly] = points[points.length - 1];
    svgEl("path", { class: "viz-spark-dot", d: `M${lx},${ly}h0.01`, "vector-effect": "non-scaling-stroke" }, spark);
  };

  const drawKpis = (m) => {
    KPI_ORDER.forEach((key) => {
      const { value, delta, spark } = refs.kpis[key];
      const kpi = m.kpis[key];
      value.textContent = formatKpi(key, kpi.value);
      const d = formatDelta(key, kpi.delta);
      delta.textContent = d.text;
      delta.dataset.tone = d.tone;
      drawSpark(spark, kpi.spark);
    });
  };

  /* ----- Tooltip ----- */

  const renderTip = (tip, title, rows) => {
    tip.textContent = "";
    el("p", { cls: "viz-tip-title", text: title }, tip);
    rows.forEach((row) => {
      const line = el("p", { cls: "viz-tip-row" }, tip);
      el("span", { cls: `legend-key legend-key--line legend-key--${row.key}`, attrs: { "aria-hidden": "true" } }, line);
      el("strong", { text: row.value }, line);
      el("span", { text: row.name }, line);
    });
    tip.hidden = false;
  };

  // Places the tooltip next to an SVG point, flipping it left near the right edge.
  const positionTip = (tip, card, svg, px, py, viewWidth) => {
    const svgBox = svg.getBoundingClientRect();
    const cardBox = card.getBoundingClientRect();
    const scale = svgBox.width / viewWidth;
    tip.style.left = `${svgBox.left - cardBox.left + px * scale}px`;
    tip.style.top = `${svgBox.top - cardBox.top + py * scale}px`;
    tip.dataset.flip = String(px > viewWidth * 0.6);
  };

  /* ----- Line chart ----- */

  const lineSeries = (m) => {
    const s = t();
    const series = [{ key: "main", name: state.area === "all" ? s.company : areaName(state.area), values: m.line.main }];
    if (m.line.reference) series.push({ key: "ref", name: s.company, values: m.line.reference });
    return series;
  };

  const drawLineTable = (m, series) => {
    const s = t();
    const lang = currentLang();
    const table = el("table", { cls: "viz-table" }, refs.line.body);
    const head = el("tr", {}, el("thead", {}, table));
    [s.month, ...series.map((sr) => sr.name), s.target].forEach((h) => el("th", { text: h, attrs: { scope: "col" } }, head));
    const tbody = el("tbody", {}, table);
    m.monthIndexes.forEach((mi, i) => {
      const row = el("tr", {}, tbody);
      el("th", { text: MONTHS[lang][mi], attrs: { scope: "row" } }, row);
      series.forEach((sr) => el("td", { cls: "num", text: formatPct(sr.values[i], lang, 1) }, row));
      el("td", { cls: "num", text: formatPct(TARGET_TURNOVER, lang, 0) }, row);
    });
  };

  const drawLine = (m) => {
    const s = t();
    const lang = currentLang();
    const { card, body, legend, tip } = refs.line;
    body.textContent = "";
    legend.textContent = "";
    tip.hidden = true;

    const series = lineSeries(m);
    if (series.length > 1) {
      series.forEach((sr) => {
        const item = el("span", { cls: "legend-item" }, legend);
        el("span", { cls: `legend-key legend-key--line legend-key--${sr.key}`, attrs: { "aria-hidden": "true" } }, item);
        el("span", { text: sr.name }, item);
      });
    }

    if (state.tables.line) {
      drawLineTable(m, series);
      return;
    }

    const width = Math.max(280, body.clientWidth);
    const height = 236;
    const margin = { top: 16, right: 84, bottom: 28, left: 44 };
    const plotW = width - margin.left - margin.right;
    const plotH = height - margin.top - margin.bottom;
    const yMax = niceMax(Math.max(...series.flatMap((sr) => sr.values), TARGET_TURNOVER) * 1.12, 5);
    const n = m.monthIndexes.length;
    const x = (i) => margin.left + (i / (n - 1)) * plotW;
    const y = (v) => margin.top + plotH - (v / yMax) * plotH;

    const svg = svgEl("svg", {
      class: "viz",
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      role: "img",
      tabindex: "0",
      "aria-label": s.lineAria,
    }, body);

    const tickStep = yMax > 20 ? 10 : 5;
    for (let v = 0; v <= yMax; v += tickStep) {
      svgEl("line", { class: v === 0 ? "viz-axis" : "viz-grid", x1: margin.left, x2: margin.left + plotW, y1: y(v), y2: y(v) }, svg);
      svgEl("text", { class: "viz-tick", x: margin.left - 8, y: y(v) + 4, "text-anchor": "end" }, svg).textContent = formatPct(v, lang, 0);
    }

    const every = plotW / n < 34 ? 2 : 1;
    m.monthIndexes.forEach((mi, i) => {
      if (i % every !== 0 && i !== n - 1) return;
      svgEl("text", { class: "viz-tick", x: x(i), y: height - 8, "text-anchor": "middle" }, svg).textContent = MONTHS[lang][mi];
    });

    // A wash under the series only when it stands alone.
    if (series.length === 1) {
      const pts = series[0].values.map((v, i) => [x(i), y(v)]);
      svgEl("path", { class: "viz-area", d: `${linePath(pts)}L${x(n - 1)},${y(0)}L${x(0)},${y(0)}Z` }, svg);
    }

    // Target: dashed reference over the grid, under the data lines.
    svgEl("line", { class: "viz-target", x1: margin.left, x2: margin.left + plotW, y1: y(TARGET_TURNOVER), y2: y(TARGET_TURNOVER) }, svg);

    [...series].reverse().forEach((sr) => {
      svgEl("path", { class: `viz-line viz-line--${sr.key}`, d: linePath(sr.values.map((v, i) => [x(i), y(v)])) }, svg);
    });

    const last = series[0].values[n - 1];
    svgEl("circle", { class: "viz-dot viz-dot--main", cx: x(n - 1), cy: y(last), r: 4 }, svg);
    svgEl("text", { class: "viz-end-label", x: x(n - 1) + 10, y: y(last) + 4 }, svg).textContent = formatPct(last, lang, 1);

    // Target name and number at the right edge, unless the end label sits there.
    const collides = Math.abs(y(last) - y(TARGET_TURNOVER)) < 15;
    svgEl("text", {
      class: "viz-target-label",
      x: collides ? margin.left + 6 : x(n - 1) + 10,
      y: collides ? y(TARGET_TURNOVER) - 7 : y(TARGET_TURNOVER) + 4,
    }, svg).textContent = `${s.target} ${formatPct(TARGET_TURNOVER, lang, 0)}`;

    attachCrosshair({ svg, card, tip, series, m, x, y, n, width, margin, plotW, plotH });
  };

  // Crosshair that snaps to the nearest month; the same readout on keyboard focus.
  const attachCrosshair = ({ svg, card, tip, series, m, x, y, n, width, margin, plotW, plotH }) => {
    const s = t();
    const lang = currentLang();
    const cross = svgEl("line", { class: "viz-cross", y1: margin.top, y2: margin.top + plotH, visibility: "hidden" }, svg);
    const dots = series.map((sr) => svgEl("circle", { class: `viz-dot viz-dot--${sr.key}`, r: 4, visibility: "hidden" }, svg));
    const hit = svgEl("rect", { class: "viz-hit", x: margin.left - 12, y: 0, width: plotW + 24, height: margin.top + plotH + 8 }, svg);
    let active = n - 1;

    const show = (i) => {
      active = i;
      cross.setAttribute("x1", x(i));
      cross.setAttribute("x2", x(i));
      cross.setAttribute("visibility", "visible");
      series.forEach((sr, k) => {
        dots[k].setAttribute("cx", x(i));
        dots[k].setAttribute("cy", y(sr.values[i]));
        dots[k].setAttribute("visibility", "visible");
      });
      renderTip(tip, MONTHS[lang][m.monthIndexes[i]], [
        ...series.map((sr) => ({ key: sr.key, value: formatPct(sr.values[i], lang, 1), name: sr.name })),
        { key: "target", value: formatPct(TARGET_TURNOVER, lang, 0), name: s.target },
      ]);
      positionTip(tip, card, svg, x(i), y(series[0].values[i]), width);
    };
    const hide = () => {
      cross.setAttribute("visibility", "hidden");
      dots.forEach((d) => d.setAttribute("visibility", "hidden"));
      tip.hidden = true;
    };

    hit.addEventListener("pointermove", (event) => {
      const box = svg.getBoundingClientRect();
      const px = ((event.clientX - box.left) / box.width) * width;
      show(Math.max(0, Math.min(n - 1, Math.round(((px - margin.left) / plotW) * (n - 1)))));
    });
    hit.addEventListener("pointerleave", hide);
    svg.addEventListener("focus", () => show(active));
    svg.addEventListener("blur", hide);
    svg.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      show(Math.max(0, Math.min(n - 1, active + (event.key === "ArrowRight" ? 1 : -1))));
    });
  };

  /* ----- Bar chart ----- */

  const drawBarsTable = (rows) => {
    const s = t();
    const lang = currentLang();
    const table = el("table", { cls: "viz-table" }, refs.bars.body);
    const head = el("tr", {}, el("thead", {}, table));
    [s.area, s.kpi.absence].forEach((h) => el("th", { text: h, attrs: { scope: "col" } }, head));
    const tbody = el("tbody", {}, table);
    rows.forEach((r) => {
      const row = el("tr", {}, tbody);
      el("th", { text: areaName(r.id), attrs: { scope: "row" } }, row);
      el("td", { cls: "num", text: formatPct(r.value, lang, 1) }, row);
    });
  };

  const drawBars = (m) => {
    const s = t();
    const lang = currentLang();
    const { card, body, tip } = refs.bars;
    body.textContent = "";
    tip.hidden = true;
    const rows = m.absenceByArea;

    if (state.tables.bars) {
      drawBarsTable(rows);
      return;
    }

    const width = Math.max(240, body.clientWidth);
    const rowH = 40;
    const barH = 12;
    const height = rows.length * rowH + 4;
    const maxValue = Math.max(...rows.map((r) => r.value));
    const scale = (v) => (v / maxValue) * (width - 60);

    const svg = svgEl("svg", { class: "viz", width, height, viewBox: `0 0 ${width} ${height}`, role: "group", "aria-label": s.barsAria }, body);
    svgEl("line", { class: "viz-axis", x1: 0.5, x2: 0.5, y1: 14, y2: height }, svg);

    rows.forEach((r, i) => {
      const top = i * rowH;
      const muted = state.area !== "all" && state.area !== r.id;
      const w = Math.max(2, scale(r.value));
      const label = `${areaName(r.id)}: ${formatPct(r.value, lang, 1)}`;
      const group = svgEl("g", { class: `viz-row${muted ? " is-muted" : ""}`, tabindex: "0", role: "img", "aria-label": label }, svg);
      svgEl("rect", { class: "viz-row-hit", x: 0, y: top, width, height: rowH }, group);
      svgEl("text", { class: "viz-bar-label", x: 0, y: top + 12 }, group).textContent = areaName(r.id);
      svgEl("path", { class: "viz-bar", d: barPath(0, top + 19, w, barH) }, group);
      svgEl("text", { class: "viz-bar-value", x: w + 7, y: top + 29 }, group).textContent = formatPct(r.value, lang, 1);

      const showTip = () => {
        renderTip(tip, areaName(r.id), [{ key: muted ? "muted" : "main", value: formatPct(r.value, lang, 1), name: s.kpi.absence }]);
        positionTip(tip, card, svg, w, top + 25, width);
      };
      const hideTip = () => { tip.hidden = true; };
      group.addEventListener("pointerenter", showTip);
      group.addEventListener("focus", showTip);
      group.addEventListener("pointerleave", hideTip);
      group.addEventListener("blur", hideTip);
    });
  };

  const drawCharts = (m) => {
    if (!refs.line || state.page !== "resumen") return;
    drawLine(m);
    drawBars(m);
  };

  /* ----- Onboarding page ----- */

  const buildOnboarding = (panel) => {
    const s = t();
    const head = el("div", { cls: "onb-head" }, panel);
    el("p", { cls: "chart-title", text: s.onbTitle }, head);
    el("p", { cls: "chart-sub", text: s.onbRule }, head);

    refs.dist = el("div", { cls: "seg-bar", attrs: { role: "img" } }, panel);
    refs.distLegend = el("div", { cls: "chart-legend" }, panel);

    const switchLabel = el("label", { cls: "switch" }, panel);
    const input = el("input", { attrs: { type: "checkbox" } }, switchLabel);
    input.checked = state.onlyFollow;
    el("span", { cls: "switch-track", attrs: { "aria-hidden": "true" } }, switchLabel);
    el("span", { text: s.onlyFollow }, switchLabel);
    input.addEventListener("change", () => {
      state.onlyFollow = input.checked;
      drawOnboarding();
    });

    const wrap = el("div", { cls: "table-wrap" }, panel);
    refs.cohortTable = el("table", { cls: "viz-table viz-table--cohort" }, wrap);
  };

  const drawDistribution = (inScope) => {
    const s = t();
    const lang = currentLang();
    refs.dist.textContent = "";
    refs.distLegend.textContent = "";
    const counts = STATUS_ORDER.map((key) => ({ key, n: inScope.filter((row) => cohortStatus(row) === key).length }));
    const total = inScope.length || 1;
    counts.forEach(({ key, n }) => {
      if (n === 0) return;
      const share = (n / total) * 100;
      const part = el("span", { cls: `seg-part seg-part--${key}` }, refs.dist);
      part.style.flexGrow = String(n);
      if (share >= 14) el("span", { text: formatPct(share, lang, 0) }, part);
      const item = el("span", { cls: "legend-item" }, refs.distLegend);
      el("span", { cls: `legend-key legend-key--rect seg-part--${key}`, attrs: { "aria-hidden": "true" } }, item);
      el("span", { text: `${s.states[key]} · ${n}` }, item);
    });
    refs.dist.setAttribute("aria-label", `${s.distLabel}: ${counts.map(({ key, n }) => `${s.states[key]} ${n}`).join(", ")}`);
  };

  const drawOnboarding = () => {
    const s = t();
    const lang = currentLang();
    const inScope = COHORT.filter(([, area]) => state.area === "all" || area === state.area);
    const rows = inScope
      .map((row) => ({ row, status: cohortStatus(row) }))
      .filter((r) => !state.onlyFollow || r.status === "follow")
      .sort((a, b) => STATUS_ORDER.indexOf(b.status) - STATUS_ORDER.indexOf(a.status) || b.row[2] - a.row[2]);

    drawDistribution(inScope);

    const table = refs.cohortTable;
    table.textContent = "";
    const head = el("tr", {}, el("thead", {}, table));
    s.cols.forEach((c) => el("th", { text: c, attrs: { scope: "col" } }, head));
    const tbody = el("tbody", {}, table);
    if (rows.length === 0) {
      el("td", { cls: "viz-empty", text: s.empty, attrs: { colspan: String(s.cols.length) } }, el("tr", {}, tbody));
      return;
    }
    rows.forEach(({ row: [name, area, days, progress], status }) => {
      const tr = el("tr", { attrs: { "data-status": status } }, tbody);
      el("th", { text: name, attrs: { scope: "row" } }, tr);
      el("td", { text: areaName(area) }, tr);
      el("td", { cls: "num", text: formatNumber(days, lang) }, tr);
      const cell = el("td", { cls: "progress-cell" }, tr);
      const meter = el("span", { cls: "meter", attrs: { "aria-hidden": "true" } }, cell);
      el("span", { cls: "meter-fill" }, meter).style.width = `${progress}%`;
      el("span", { cls: "num", text: formatPct(progress, lang, 0) }, cell);
      const statusCell = el("td", {}, tr);
      const label = el("span", { cls: `status status--${status}` }, statusCell);
      el("span", { cls: "status-icon", text: STATUS_ICON[status], attrs: { "aria-hidden": "true" } }, label);
      el("span", { text: s.states[status] }, label);
    });
  };

  /* ----- Glossary page ----- */

  const buildGlossary = (panel) => {
    el("p", { cls: "chart-sub gloss-lead", text: t().glossLead }, panel);
    const list = el("dl", { cls: "gloss" }, panel);
    GLOSSARY[currentLang()].forEach((entry) => {
      const item = el("div", { cls: "gloss-item" }, list);
      el("dt", { text: entry.name }, item);
      el("dd", { text: entry.def }, item);
      el("code", { text: entry.dax }, el("pre", { cls: "code" }, el("dd", {}, item)));
    });
  };

  /* ----- State changes ----- */

  const syncPeriodButtons = () => {
    refs.periodButtons.forEach((btn, i) => btn.setAttribute("aria-pressed", String(PERIODS[i] === state.period)));
  };

  const syncPage = () => {
    refs.pageTitle.textContent = t().pages[state.page];
    refs.pageTabs.forEach((tab) => {
      const selected = tab.dataset.page === state.page;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    Object.entries(refs.panels).forEach(([key, panel]) => {
      panel.hidden = key !== state.page;
    });
    drawCharts(shown);
  };

  const setPage = (page) => {
    state.page = page;
    syncPage();
  };

  const interpolateModel = (from, to, p) => {
    const kpis = {};
    KPI_ORDER.forEach((key) => {
      kpis[key] = { ...to.kpis[key], value: lerp(from.kpis[key].value, to.kpis[key].value, p) };
    });
    const sameShape =
      from.line.main.length === to.line.main.length &&
      Boolean(from.line.reference) === Boolean(to.line.reference);
    const line = sameShape
      ? {
          main: to.line.main.map((v, i) => lerp(from.line.main[i], v, p)),
          reference: to.line.reference && to.line.reference.map((v, i) => lerp(from.line.reference[i], v, p)),
        }
      : to.line;
    const absenceByArea = to.absenceByArea.map((r) => {
      const before = from.absenceByArea.find((x) => x.id === r.id);
      return { ...r, value: lerp(before.value, r.value, p) };
    });
    return { ...to, kpis, line, absenceByArea };
  };

  const setFilter = (patch) => {
    Object.assign(state, patch);
    syncPeriodButtons();
    const from = shown;
    model = buildModel(state);
    cancelTween();
    cancelTween = tween(TWEEN_MS, (p) => {
      shown = interpolateModel(from, model, p);
      drawKpis(shown);
      drawCharts(shown);
    });
    drawOnboarding();
  };

  const render = () => {
    buildSkeleton();
    drawKpis(shown);
    drawCharts(shown);
    drawOnboarding();
  };

  render();
  onLangChange(render);
};
