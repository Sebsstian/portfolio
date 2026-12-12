// Conmutador ES/EN.
// El español vive en el HTML (es el idioma por defecto y lo que ven los
// buscadores); aquí solo está el inglés. Las cadenas son literales de este
// archivo —no entra nada del usuario— por lo que asignarlas con innerHTML
// es seguro y permite conservar el <strong> dentro de las viñetas.

const EN = {
  "funds.caption": "Data preparation and analysis tools",
  "funds.reporting": "Automated reporting",
  "funds.consolidation": "Data consolidation",
  "onboarding.caption": "Individual progress by stage",
  "order.tracking": "Request tracking",
  "order.approved": "Approved",
  "order.approval": "Approval",
  "order.request": "Request",
  "idea.caption": "Idea assessment and tracking",
  "order.caption": "Example of request tracking",
  skip: "Skip to content",
  "nav.demos":
    "Demos",

  "nav.exp": "Experience",
  "nav.projects": "Projects",
  "nav.edu": "Education",
  "nav.certs": "Certifications",
  "nav.stack": "Stack",
  "nav.contact": "Contact",

  "hero.role":
    "Industrial Engineering · final year",
  "hero.tagline":
    "I build Power BI dashboards, Power Apps apps, AI-assisted automations and 3D models for layout decisions. Before automating a step, I find out why it exists.",
  "hero.cta": "Get in touch",
  "hero.ctaDemos":
    "See demos",
  "hero.status": "Thesis student at Viña Concha y Toro",
  "hero.note": "The best automation doesn't speed up the step — it removes it.",
  "hero.basedIn": "Based in",
  "hero.stackNow": "Current stack",
  "hero.langs": "Languages",
  "lang.es": "Spanish · Native",
  "lang.en": "English · B2",
  "index.dash":
    "Dashboards",
  "index.dashDesc":
    "People Analytics · Power BI",
  "index.app":
    "Apps",
  "index.appDesc":
    "Power Apps · Power Automate",
  "index.model":
    "3D models",
  "index.modelDesc":
    "Interactive office · three.js",

  "marquee.label": "Where I've worked and studied",
  "demos.label":
    "Interactive demos",
  "demos.lead":
    "I built these three exercises for my portfolio using fictional data and rules. You can try them in your browser.",
  "demo.loading":
    "Loading the interactive demo…",
  "demo.look":
    "What to look at",
  "spec.work":
    "At work",
  "spec.here":
    "Here",
  "spec.data":
    "Data",
  "spec.fictional":
    "Fictional",
  "demo1.title":
    "People Analytics dashboard",
  "demo1.dek":
    "Explore workforce metrics in the executive summary. Filter by team or period, review onboarding details and see how the measures are calculated in DAX.",
  "demo1.here":
    "SVG and JavaScript, no libraries",
  "demo1.n1":
    "Filter by an area: the rest turns grey and the line compares it with the company total.",
  "demo1.n2":
    "On “Onboarding”, the rule that flags who needs follow-up is written next to the table, not hidden inside a measure.",
  "demo1.n3":
    "Every chart has a table view and works with the keyboard: the same data, accessible and copyable.",
  "demo2.title":
    "Improvement ideas app",
  "demo2.dek":
    "Submit an idea, assess it with a sample rubric and track its progress. Each screen includes a Power Fx formula or a Power Automate flow illustrating that step. Notifications are simulated.",
  "demo2.here":
    "JavaScript, no libraries",
  "demo2.n1":
    "Submit the empty form: validation explains what's missing, field by field.",
  "demo2.n2":
    "Adjust the criteria and see when the score allows the idea to be approved.",
  "demo2.n3":
    "Savings are recorded twice: the estimate on approval and the actual figure after implementation, in labour hours and in pesos.",
  "demo3.title":
    "An office in 3D",
  "demo3.dek":
    "I designed a fictional office to compare two seating plans. What changes when teams that collaborate frequently sit closer together?",
  "demo3.here":
    "three.js (WebGL)",
  "demo3.n1":
    "Switch between layouts A and B to compare where each team sits.",
  "demo3.n2":
    "Rotate the model to explore the space or use the floor plan to compare distances.",
  "demo3.n3":
    "The weighted mean distance gives more weight to journeys between teams that interact more often.",

  "exp.label": "Experience",
  present: "present",

  "exp.cyt.title": "Internship &amp; Degree Thesis",
  "exp.cyt.role": "Operational Excellence &amp; Corporate Processes Division",
  "exp.cyt.b1":
    "I built <strong>Power BI onboarding dashboards</strong> for the People team. We agreed on how to measure progress, and I documented the metrics.",
  "exp.cyt.b2":
    "Designed and built an <strong>improvement-ideas app</strong> with Power Apps and Power Automate: submission, rubric-based review, automatic notifications, and estimated and actual savings in labour hours and pesos.",
  "exp.cyt.b3":
    "I analysed queries to an <strong>AI assistant</strong> to identify recurring topics and usage trends.",
  "exp.cyt.b4":
    "I automated spreadsheet consolidation and <strong>financial control reporting</strong> with Power Query, Power Automate and Power BI.",
  "exp.cyt.b5":
    "I proposed a <strong>Power BI reporting template</strong>, stabilised an approval app integrated with SAP and developed an operational reporting app using Dataverse.",
  "exp.cyt.b6":
    "I led a <strong>hands-on generative AI session</strong> on responsible use of corporate data.",

  "exp.ponsse.title": "Human Resources Internship",
  "exp.ponsse.role": "People, Safety &amp; Culture",
  "exp.ponsse.b1":
    "I helped analyse <strong>workforce metrics</strong> including turnover, absence, overtime and employee sentiment.",
  "exp.ponsse.b2":
    "I documented the existing objectives-based <strong>variable pay</strong> scheme and peer recognition programme.",
  "exp.ponsse.b3":
    "Drafted a procedure for the area, refined with the team's feedback, and compared the labour frameworks of Uruguay and Chile.",
  "exp.ponsse.b4":
    "Supported the onboarding of new employees in a team with professionals from Latin America and Europe.",

  "exp.watts.title": "Industrial Processes Internship",
  "exp.watts.role": "Quality assurance",
  "exp.watts.b1":
    "Quality management control across the dairy plant's production processes (Watt's produces the Danone brand in Chile under licence).",
  "exp.watts.b2":
    "Kaizen project to <strong>cut the monthly cost of CIP cleaning</strong>: I separated idle time from material losses in the historical records.",
  "exp.watts.b3": "Control and tracking of supplies and raw materials inventory.",

  "tag.onboarding": "Onboarding",
  "tag.procedures": "Procedures",
  "tag.multicultural": "Multicultural teams",
  "tag.varcomp":
    "Variable compensation",
  "tag.quality": "Quality management",
  "tag.dataanalysis": "Data analysis",
  "tag.inventory": "Inventory",

  "proj.label": "Projects",
  "proj.lead":
    "Selected work from my internships and university projects. Each case describes the problem, tools and method.",
  "proj.tab1": "Corporate",
  "proj.tab2": "Academic",

  "dg.induccion.top": "Progress per person",
  "dg.stage1": "Stage 1",
  "dg.stage2": "Stage 2",
  "dg.stage3": "Stage 3",
  "dg.stage4": "Stage 4",
  "dg.ideas.top":
    "From idea to measured savings",
  "dg.ideas.loop":
    "Review",
  "dg.ideas.s1":
    "Idea",
  "dg.ideas.s2":
    "Rubric",
  "dg.ideas.s3":
    "Build",
  "dg.ideas.s4":
    "Savings",
  "dg.ideas.bottom":
    "Every status change sends its own notice",

  "method.tools": "Tools",
  "method.method": "Methodology",

  "proj.ordenes.title": "Payment orders and commercial agreements",
  "proj.ordenes.desc":
    "I stabilised an approval app integrated with SAP and documented how it works for the IT team.",
  "proj.ordenes.method":
    "User testing, functional documentation and preparation for handover to IT.",


  "proj.induccion.title":
    "Onboarding tracking dashboards",
  "proj.induccion.meta":
    "PEOPLE DIVISION",
  "proj.induccion.desc":
    "The People team needed to track onboarding. I built dashboards that summarise progress and help identify where support is needed.",
  "proj.induccion.method":
    "Process mapping with the area, statuses and calculation rule agreed before building, and a glossary that documents every measure.",
  "proj.ideas.title":
    "Improvement ideas app",
  "proj.ideas.meta":
    "OPERATIONAL EXCELLENCE",
  "proj.ideas.desc":
    "An app where employees submit improvement ideas and the area reviews them with a rubric. Every status change triggers an automatic notification, and every implemented idea records its estimated and actual savings, in labour hours and in pesos.",
  "proj.ideas.method":
    "A weighted rubric for review, automatic notifications on every status change, and savings valued at the labour-hour cost.",

  "proj.fondos.title":
    "Expense fund control",
  "proj.fondos.meta": "ACCOUNTS PAYABLE",
  "proj.fondos.desc":
    "I combined spreadsheet data and automated the preparation of control reports. The team can review the results in Power BI.",
  "proj.fondos.method":
    "Input file specification, versioned data contract between stages, and measures defined before building the dashboard.",

  "proj.smartyard.meta": "INNOVATION IN PRODUCTS AND SERVICES",
  "proj.smartyard.desc":
    "We studied container yard planning at San Vicente Terminal Internacional. Site visits and interviews informed a dashboard prototype designed to help reduce unnecessary moves.",
  "proj.smartyard.tools":
    "Advanced Excel · Analysis of SVTI annual reports 2021–2025 · Dashboard prototype",
  "proj.smartyard.method":
    "Site visit and interview with the process owner, flow mapping, impact vs. feasibility matrix, value proposition and pitch.",

  "proj.arauco.title": "Reducing truck turnaround time",
  "proj.arauco.desc":
    "We analysed truck turnaround times at Arauco. We mapped the process, identified delays and proposed improvements in an A3 report.",
  "proj.arauco.tools":
    "Value Stream Map · Ishikawa diagram (6M) · Five whys · A3 · Excel",
  "proj.arauco.method":
    "Full DMAIC cycle: define the waste, measure with real gatehouse data, analyse root cause, propose countermeasures and define the control plan.",

  "proj.ruteo.title": "Ruteo — Night carpooling",
  "proj.ruteo.meta": "ECONOMIC INTEGRATION PROJECT",
  "proj.ruteo.desc":
    "Verified university carpooling for Greater Concepción in the 22:00–06:00 window, aimed at the night trip that currently has no safe alternative. Includes market study, app prototype and a full economic assessment.",
  "proj.ruteo.tools": "Financial modelling in Excel · App prototype · Market survey",
  "proj.ruteo.method":
    "Feasibility study, projected cash flow, and assessment with NPV and IRR across three financing scenarios.",

  "proj.brew.title": "BrewMaster — Procurement policy",
  "proj.brew.meta": "PROCUREMENT MANAGEMENT",
  "proj.brew.desc":
    "We compared demand forecasts for a coffee distributor and used the selected model to calculate order quantities and safety stock.",
  "proj.brew.tools": "Advanced Excel · Holt-Winters · EOQ",
  "proj.brew.method":
    "Forecast method selection by fit error, economic order quantity calculation, and safety stock sizing by service level.",

  "proj.conecta.meta": "UCSC START-UP CHALLENGE",
  "proj.conecta.desc":
    "Working prototype of a mobile app connecting entrepreneurs and services in the Biobío Region. I designed the user flow, the app architecture and the business model, which we defended in a final pitch.",
  "proj.conecta.tools":
    "SPA prototype (HTML · CSS · JavaScript) · Economic model in Excel",
  "proj.conecta.method":
    "Value proposition validation, business model design and financial projection defended before a panel.",

  "proj.cip.title": "Kaizen — Reducing CIP times",
  "proj.cip.meta": "WATT'S · CHILLÁN PLANT",
  "proj.cip.desc":
    "Kaizen project at a dairy plant to reduce Clean In Place (CIP) cleaning times: analysis of cleaning-cycle data, identification of idle time and proposals to lower the operating cost of the process.",
  "proj.cip.tools": "Excel · CIP cycle records",
  "proj.cip.method":
    "Kaizen: process observation on the plant floor, analysis of historical washing data, and an improvement proposal with deliverables for the quality area.",

  "edu.label": "Education",
  "edu.ici.title": "Industrial Engineering (final year)",
  "edu.ici.b1":
    "Training in operations management, project appraisal, procurement management, Lean, innovation and people management (HR and Business Capstone Project).",
  "edu.ici.b2":
    "Projects applied at real companies in the Biobío Region: Arauco S.A., San Vicente Terminal Internacional and distribution.",
  "edu.ici.b3":
    "Degree thesis in progress at the Operational Excellence Division of Viña Concha y Toro.",
  "edu.lic.title": "Bachelor's Degree in Engineering",
  "edu.lic.b1":
    "Academic degree obtained during the programme, grounded in engineering sciences, mathematics and management.",
  "edu.school.date": "Graduated",
  "edu.school.title": "Primary and secondary education",

  "tag.ops": "Operations management",
  "tag.projeval": "Project appraisal",
  "tag.supply": "Procurement",
  "tag.innovation": "Innovation",
  "tag.hr": "People management",

  "cert.label": "Certifications",
  "cert.lead":
    "Courses completed at UCSC whose credentials are being issued by the university, plus verifiable external certifications.",
  "cert.pbi.title": 'Power BI Fundamentals <span class="issuer">· UCSC</span>',
  "cert.pbi.desc":
    "Power BI course at Universidad Católica de la Santísima Concepción: data modelling, measures and dashboard building. The foundation I later applied to the onboarding tracking dashboards at Viña Concha y Toro.",
  "cert.ai.title":
    'AI certifications <span class="issuer">· OpenAI · Anthropic</span>',
  "cert.ai.desc":
    "AI Foundations and AI Leadership (OpenAI); Claude 101 and Claude Code 101 (Anthropic). How to work with language models: prompting, workflows and agents, AI-assisted development and responsible use of data. They underpin the AI training I delivered to the division.",
  "cert.sap.title": 'Business processes with SAP <span class="issuer">· UCSC</span>',
  "cert.sap.desc":
    "Introduction to key organisational business processes with SAP: system navigation and management modules applied to procurement and finance. Knowledge I use today in the SAP integration.",
  "cert.innov.title":
    'Innovation in Products and Services <span class="issuer">· UCSC</span>',
  "cert.innov.desc":
    "Innovation course taken with the SmartYard project for San Vicente Terminal Internacional, in the LTTS × MEDLOG challenge: on-site research, value proposition and a pitch to the port's counterpart.",
  "cert.eng.title": 'English — Level B2 <span class="issuer">· EF SET</span>',
  "cert.eng.desc":
    "EF SET exam with a B2 result under the Common European Framework of Reference. Working level in multicultural environments, applied during the internship at Ponsse Uruguay with teams from Latin America and Europe.",

  "tag.datamodel": "Data modelling",
  "tag.dashboards": "Dashboards",
  "tag.processes": "Business processes",
  "tag.valueprop": "Value proposition",
  "tag.fieldwork": "Field validation",
  "tag.aiworkflows": "AI workflows",
  "tag.responsibleai": "Responsible AI",

  "stack.label": "Stack",
  "stack.data":
    "Data &amp; analysis",
  "stack.ai": "Applied AI",
  "stack.web":
    "Web &amp; 3D modelling",
  "stack.lean":
    "Continuous improvement &amp; ERP",

  "tag.excel": "Advanced Excel",
  "tag.agents": "Corporate agents",
  "tag.prompts": "Prompt design",
  "tag.training": "Internal training",
  "tag.asis": "AS-IS mapping",
  "tag.handover": "Handover to IT",
  "tag.rls":
    "Row-level security",
  "tag.turnover":
    "Turnover",
  "tag.absence":
    "Absenteeism",
  "tag.overtime":
    "Overtime",
  "tag.hhcost":
    "Labour-hour cost",
  "tag.layout":
    "Layout models",
  "tag.aidev":
    "AI-assisted development",
  "tag.queries":
    "Query analysis",

  "about.label": "About me",
  "about.p1":
    "I'm a final-year <strong>Industrial Engineering</strong> student at Universidad Católica de la Santísima Concepción. I'm doing my internship and degree thesis at the Operational Excellence Division of Viña Concha y Toro, where I build Power BI dashboards, Power Apps apps and automations with Power Automate and AI, including for the People division.",
  "about.p2":
    "I work by a simple rule: the best automation doesn't speed up the step, it removes it. And every solution should be born with an owner, an indicator and a way to measure itself.",
  "about.p3":
    "I want to build my career in People Analytics, compensation and operational excellence: turning people and process data into decisions that can be measured.",

  "ref.label": "What people say",
  "ref.lead": "Extracts from the formal evaluations by my internship supervisors.",
  "ref.q1":
    "Sebastián worked on a Kaizen project focused on reducing CIP cleaning times and did a very good job. He stood out for his speed and clarity in carrying out tasks, making his deliverables understandable and useful. He was always willing to deliver what was asked and contributed ideas to improve his work, which helped the project move forward.",
  "ref.c1": "Quality Manager, Watt's S.A.",
  "ref.q2":
    "He adapted and integrated quickly into the teams, without difficulty. He took an active part in drafting a procedure for the area, showing the ability to adjust it based on feedback from the Human Resources team.",
  "ref.c2": "People, Safety &amp; Culture Manager, Ponsse Uruguay",

  "contact.label": "Contact",
  "contact.lead":
    "I'm looking for opportunities in People Analytics, operational excellence and data-driven automation. If my profile fits your team, get in touch.",
  "contact.email": "The most direct way.",
  "contact.linkedin": "Career history and updates.",
  "contact.phoneKey": "phone",
  "contact.phone": "Chile, business hours.",

  "footer.loc": "Santiago, Chile",
};

const STORAGE_KEY = "sbt-lang";
const nodes = [...document.querySelectorAll("[data-i18n]")];

// El HTML nace en español: se guarda como fuente antes de tocar nada.
const ES = new Map(nodes.map((el) => [el, el.innerHTML]));

const TITLE = { es: document.title, en: "Sebastián Saavedra — Industrial Engineering" };

const setLang = (lang, { persist = true } = {}) => {
  const useEnglish = lang === "en";

  nodes.forEach((el) => {
    const key = el.dataset.i18n;
    const english = EN[key];
    if (useEnglish && english !== undefined) {
      el.innerHTML = english;
    } else {
      el.innerHTML = ES.get(el);
    }
  });

  document.documentElement.lang = useEnglish ? "en" : "es";
  document.title = useEnglish ? TITLE.en : TITLE.es;

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });

  // Las demos (js/demos/) arman su propio DOM y se redibujan con este aviso.
  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Modo privado de Safari: el idioma no persiste, pero la página funciona.
    }
  }
};

document.querySelectorAll(".lang-switch button").forEach((btn) => {
  btn.addEventListener("click", () => setLang(btn.dataset.lang));
});

// Prioridad: ?lang= en la URL → elección guardada → idioma del navegador.
const fromUrl = new URLSearchParams(location.search).get("lang");
let stored = null;
try {
  stored = localStorage.getItem(STORAGE_KEY);
} catch {
  stored = null;
}
const initial =
  fromUrl === "en" || fromUrl === "es"
    ? fromUrl
    : stored === "en" || stored === "es"
      ? stored
      : navigator.language?.startsWith("en")
        ? "en"
        : "es";

if (initial === "en") setLang("en", { persist: false });
