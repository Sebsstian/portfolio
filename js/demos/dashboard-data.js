// Fictional data, texts and model behind the People Analytics dashboard demo.
// Generated from a fixed seed: every visit shows the same numbers, none real.

import { seeded } from "./util.js";

const HISTORY = 24; // 12 months on screen + 12 for the previous window
export const TARGET_TURNOVER = 15;
const FOLLOW_UP_DAYS = 45;
const FOLLOW_UP_PROGRESS = 60;
export const TWEEN_MS = 520;
export const PERIODS = [12, 6];

export const AREAS = [
  { id: "ops", es: "Operaciones", en: "Operations", base: 240, turnover: 0.17, growth: 0.02, absence: 0.052, onboarding: 0.82, trend: 0.1 },
  { id: "log", es: "Logística", en: "Logistics", base: 180, turnover: 0.24, growth: 0.04, absence: 0.064, onboarding: 0.74, trend: 0.24 },
  { id: "com", es: "Comercial", en: "Sales", base: 130, turnover: 0.14, growth: 0.03, absence: 0.037, onboarding: 0.86, trend: 0 },
  { id: "cx", es: "Atención al cliente", en: "Customer service", base: 95, turnover: 0.27, growth: 0.05, absence: 0.049, onboarding: 0.78, trend: -0.08 },
  { id: "adm", es: "Administración", en: "Administration", base: 70, turnover: 0.09, growth: 0.01, absence: 0.028, onboarding: 0.91, trend: 0 },
];

export const MONTHS = {
  es: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

// Onboarding cohort: [name, area, days since start, progress %]. Fictional people.
export const COHORT = [
  ["Valentina P.", "ops", 104, 100],
  ["Matías R.", "log", 88, 42],
  ["Camila S.", "cx", 75, 61],
  ["Benjamín T.", "log", 69, 35],
  ["Josefa M.", "com", 63, 78],
  ["Tomás A.", "ops", 58, 44],
  ["Antonia V.", "adm", 52, 70],
  ["Lucas F.", "log", 47, 63],
  ["Martina G.", "cx", 94, 28],
  ["Diego C.", "ops", 33, 30],
  ["Florencia H.", "com", 26, 22],
  ["Joaquín L.", "cx", 18, 12],
  ["Isidora B.", "ops", 112, 100],
  ["Vicente N.", "log", 9, 6],
];

export const STATUS_ORDER = ["done", "ongoing", "follow"];
export const STATUS_ICON = { done: "✓", ongoing: "○", follow: "▲" };

export const STR = {
  es: {
    app: "Personas",
    pages: { resumen: "Resumen ejecutivo", induccion: "Inducción", glosario: "Glosario" },
    pagesLabel: "Páginas del informe",
    period: "Período",
    periods: { 12: "12 meses", 6: "6 meses" },
    area: "Área",
    allAreas: "Todas las áreas",
    fictional: "Datos ficticios",
    kpi: {
      headcount: "Dotación",
      turnover: "Rotación anualizada",
      absence: "Ausentismo",
      onboarding: "Inducción completa",
    },
    vsPrev: "vs. período anterior",
    pp: "pp",
    lineTitle: "Rotación mensual anualizada",
    lineSub: "Egresos del mes sobre la dotación promedio, × 12",
    target: "Meta",
    company: "Total compañía",
    barsTitle: "Ausentismo por área",
    barsSub: "Promedio del período, ponderado por dotación",
    showTable: "Ver tabla",
    showChart: "Ver gráfico",
    month: "Mes",
    onbTitle: "Personas en inducción hoy",
    onbRule: `Regla ficticia de seguimiento: más de ${FOLLOW_UP_DAYS} días desde el ingreso y menos de ${FOLLOW_UP_PROGRESS} % de avance.`,
    onlyFollow: "Solo las que requieren seguimiento",
    cols: ["Persona", "Área", "Días desde el ingreso", "Avance", "Estado"],
    states: { done: "Completa", ongoing: "En curso", follow: "Requiere seguimiento" },
    empty: "Nadie en este filtro requiere seguimiento.",
    distLabel: "Estado de la inducción",
    glossLead:
      "Estas definiciones y reglas se diseñaron para los datos ficticios de esta demo.",
    lineAria: "Gráfico de líneas de la rotación mensual anualizada. Usa las flechas para recorrer los meses.",
    barsAria: "Gráfico de barras del ausentismo por área",
  },
  en: {
    app: "People",
    pages: { resumen: "Executive summary", induccion: "Onboarding", glosario: "Glossary" },
    pagesLabel: "Report pages",
    period: "Period",
    periods: { 12: "12 months", 6: "6 months" },
    area: "Area",
    allAreas: "All areas",
    fictional: "Fictional data",
    kpi: {
      headcount: "Headcount",
      turnover: "Annualised turnover",
      absence: "Absenteeism",
      onboarding: "Onboarding completed",
    },
    vsPrev: "vs. previous period",
    pp: "pp",
    lineTitle: "Monthly annualised turnover",
    lineSub: "Leavers in the month over average headcount, × 12",
    target: "Target",
    company: "Company total",
    barsTitle: "Absenteeism by area",
    barsSub: "Period average, weighted by headcount",
    showTable: "Show table",
    showChart: "Show chart",
    month: "Month",
    onbTitle: "People in onboarding today",
    onbRule: `Fictional follow-up rule: more than ${FOLLOW_UP_DAYS} days since start and less than ${FOLLOW_UP_PROGRESS}% progress.`,
    onlyFollow: "Only those needing follow-up",
    cols: ["Person", "Area", "Days since start", "Progress", "Status"],
    states: { done: "Completed", ongoing: "In progress", follow: "Needs follow-up" },
    empty: "Nobody in this filter needs follow-up.",
    distLabel: "Onboarding status",
    glossLead:
      "These definitions and rules were designed for the fictional data in this demo.",
    lineAria: "Line chart of monthly annualised turnover. Use the arrow keys to move across months.",
    barsAria: "Bar chart of absenteeism by area",
  },
};

export const GLOSSARY = {
  es: [
    {
      name: "Dotación",
      def: "Personas con contrato vigente al cierre del período.",
      dax: "Dotación =\nVAR Corte = MAX ( Calendario[Fecha] )\nRETURN\n    COUNTROWS (\n        FILTER (\n            Contratos,\n            Contratos[Inicio] <= Corte\n                && ( ISBLANK ( Contratos[Término] )\n                    || Contratos[Término] >= Corte )\n        )\n    )",
    },
    {
      name: "Rotación anualizada %",
      def: "Egresos del período sobre la dotación promedio, llevados a base anual.",
      dax: "Rotación anualizada % =\nVAR Meses = DISTINCTCOUNT ( Calendario[Mes] )\nRETURN\n    DIVIDE ( [Egresos], [Dotación promedio] )\n        * DIVIDE ( 12, Meses )",
    },
    {
      name: "Ausentismo %",
      def: "Días de ausencia sobre los días programados de trabajo.",
      dax: "Ausentismo % =\nDIVIDE ( SUM ( Ausencias[Días] ), [Días programados] )",
    },
    {
      name: "Inducción completa",
      def: "Promedio de las tasas mensuales de finalización por área, ponderado por la cantidad de ingresos en cada grupo.",
      dax: "Inducción completa % =\nDIVIDE (\n    SUMX ( Inducción, Inducción[Ingresos] * Inducción[Tasa de finalización] ),\n    SUM ( Inducción[Ingresos] )\n)",
    },
    {
      name: "Requiere seguimiento",
      def: `Ingreso con más de ${FOLLOW_UP_DAYS} días y menos de ${FOLLOW_UP_PROGRESS} % de avance en su inducción.`,
      dax: `Requiere seguimiento =\nVAR Dias =\n    DATEDIFF ( MAX ( Ingresos[Fecha] ), TODAY (), DAY )\nRETURN\n    IF ( Dias > ${FOLLOW_UP_DAYS} && [Avance inducción %] < ${FOLLOW_UP_PROGRESS / 100}, 1, 0 )`,
    },
  ],
  en: [
    {
      name: "Headcount",
      def: "People with an active contract at the end of the period.",
      dax: "Headcount =\nVAR Cutoff = MAX ( Calendar[Date] )\nRETURN\n    COUNTROWS (\n        FILTER (\n            Contracts,\n            Contracts[Start] <= Cutoff\n                && ( ISBLANK ( Contracts[End] )\n                    || Contracts[End] >= Cutoff )\n        )\n    )",
    },
    {
      name: "Annualised turnover %",
      def: "Leavers in the period over average headcount, scaled to a yearly rate.",
      dax: "Annualised turnover % =\nVAR Months = DISTINCTCOUNT ( Calendar[Month] )\nRETURN\n    DIVIDE ( [Leavers], [Average headcount] )\n        * DIVIDE ( 12, Months )",
    },
    {
      name: "Absenteeism %",
      def: "Days of absence over scheduled working days.",
      dax: "Absenteeism % =\nDIVIDE ( SUM ( Absences[Days] ), [Scheduled days] )",
    },
    {
      name: "Onboarding completed",
      def: "Average monthly completion rate across teams, weighted by the number of hires in each group.",
      dax: "Onboarding completed % =\nDIVIDE (\n    SUMX ( Onboarding, Onboarding[Hires] * Onboarding[Completion rate] ),\n    SUM ( Onboarding[Hires] )\n)",
    },
    {
      name: "Needs follow-up",
      def: `New hire with more than ${FOLLOW_UP_DAYS} days and less than ${FOLLOW_UP_PROGRESS}% onboarding progress.`,
      dax: `Needs follow-up =\nVAR DaysIn =\n    DATEDIFF ( MAX ( Hires[Date] ), TODAY (), DAY )\nRETURN\n    IF ( DaysIn > ${FOLLOW_UP_DAYS} && [Onboarding progress %] < ${FOLLOW_UP_PROGRESS / 100}, 1, 0 )`,
    },
  ],
};

/* ---------- Fictional data ---------- */

const buildHistory = () => {
  const rand = seeded(20261211);
  return AREAS.map((area) => {
    let headcount = area.base;
    const months = [];
    for (let m = 0; m < HISTORY; m += 1) {
      const monthOfYear = m % 12;
      const turnoverSeason = 1 + 0.25 * Math.cos((2 * Math.PI * (monthOfYear - 2)) / 12);
      const absenceSeason = 1 + 0.3 * Math.cos((2 * Math.PI * (monthOfYear - 6)) / 12);
      const trend = m >= 12 ? 1 - area.trend * ((m - 12) / 11) : 1;
      const exits = headcount * (area.turnover / 12) * turnoverSeason * trend * (0.82 + 0.36 * rand());
      const hires = Math.max(0.5, exits + headcount * (area.growth / 12) + (rand() - 0.4) * 2);
      const start = headcount;
      headcount = Math.max(1, headcount - exits + hires);
      months.push({
        start,
        end: headcount,
        exits,
        hires,
        absence: area.absence * absenceSeason * (0.9 + 0.2 * rand()),
        onboarding: Math.min(0.98, area.onboarding + (rand() - 0.5) * 0.1 + (m >= 12 ? 0.05 * ((m - 12) / 11) : 0)),
      });
    }
    return { ...area, months };
  });
};

const HISTORY_DATA = buildHistory();

const sum = (items, pick) => items.reduce((acc, item) => acc + pick(item), 0);

const monthAggregate = (areas, m) => {
  const avg = sum(areas, (a) => (a.months[m].start + a.months[m].end) / 2);
  const hires = sum(areas, (a) => a.months[m].hires);
  return {
    end: sum(areas, (a) => a.months[m].end),
    avg,
    exits: sum(areas, (a) => a.months[m].exits),
    hires,
    absence: sum(areas, (a) => a.months[m].absence * ((a.months[m].start + a.months[m].end) / 2)) / avg,
    onboarding: sum(areas, (a) => a.months[m].onboarding * a.months[m].hires) / hires,
  };
};

const windowStats = (areas, endIndex, size) => {
  const months = Array.from({ length: size }, (_, i) => monthAggregate(areas, endIndex - size + 1 + i));
  const avgHeadcount = sum(months, (x) => x.avg) / size;
  return {
    months,
    headcount: months[months.length - 1].end,
    turnover: (sum(months, (x) => x.exits) / avgHeadcount) * (12 / size) * 100,
    absence: (sum(months, (x) => x.absence * x.avg) / sum(months, (x) => x.avg)) * 100,
    onboarding: (sum(months, (x) => x.onboarding * x.hires) / sum(months, (x) => x.hires)) * 100,
  };
};

const monthlyTurnover = (months) => months.map((x) => (x.exits / x.avg) * 1200);

export const buildModel = ({ period, area }) => {
  const scope = area === "all" ? HISTORY_DATA : HISTORY_DATA.filter((a) => a.id === area);
  const current = windowStats(scope, HISTORY - 1, period);
  const previous = windowStats(scope, HISTORY - 1 - period, period);
  const company = windowStats(HISTORY_DATA, HISTORY - 1, period);
  const absenceByArea = HISTORY_DATA.map((a) => ({
    id: a.id,
    value: windowStats([a], HISTORY - 1, period).absence,
  })).sort((x, y) => y.value - x.value);

  return {
    monthIndexes: current.months.map((_, i) => (HISTORY - period + i) % 12),
    kpis: {
      headcount: {
        value: current.headcount,
        delta: ((current.headcount - previous.headcount) / previous.headcount) * 100,
        spark: current.months.map((x) => x.end),
      },
      turnover: { value: current.turnover, delta: current.turnover - previous.turnover, spark: monthlyTurnover(current.months) },
      absence: { value: current.absence, delta: current.absence - previous.absence, spark: current.months.map((x) => x.absence * 100) },
      onboarding: { value: current.onboarding, delta: current.onboarding - previous.onboarding, spark: current.months.map((x) => x.onboarding * 100) },
    },
    line: {
      main: monthlyTurnover(current.months),
      reference: area === "all" ? null : monthlyTurnover(company.months),
    },
    absenceByArea,
  };
};

export const cohortStatus = ([, , days, progress]) => {
  if (progress >= 100) return "done";
  if (days > FOLLOW_UP_DAYS && progress < FOLLOW_UP_PROGRESS) return "follow";
  return "ongoing";
};

export const KPI_ORDER = ["headcount", "turnover", "absence", "onboarding"];
// Whether a rise is good news: drives the delta tone, always paired with an arrow.
export const UP_IS_GOOD = { headcount: null, turnover: false, absence: false, onboarding: true };
export const FLAT = 0.05;
