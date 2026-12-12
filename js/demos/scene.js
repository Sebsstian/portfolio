import { currentLang, el, onLangChange, svgEl } from "./util.js";
import { slots, plans, teams, metrics } from "./office-layout.js";

const script = path => new Promise((resolve, reject) => {
  const element = document.createElement("script");
  element.src = new URL(path, import.meta.url);
  element.onload = resolve;
  element.onerror = reject;
  document.head.append(element);
});

function buildOffice(T, stage) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0x161b23);
  const canvas = renderer.domElement;
  canvas.className = "scene-canvas";
  canvas.setAttribute("aria-hidden", "true");
  stage.append(canvas);
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-40,40,30,-30,0.1,250);
  const controls = new T.OrbitControls(camera, canvas);
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.maxPolarAngle = Math.PI * 0.46;
  controls.touches.ONE = null;
  controls.touches.TWO = T.TOUCH.DOLLY_ROTATE;
  const render = () => renderer.render(scene, camera);
  controls.addEventListener("change", render);
  scene.add(new T.HemisphereLight(0xfff6e7,0x636e80,1.05));
  const sun = new T.DirectionalLight(0xffe9ce,0.85);
  sun.position.set(-20,45,18);
  scene.add(sun);

  const cube = new T.BoxGeometry(1,1,1);
  // Batch repeated furniture components by finish to keep mobile draw calls low.
  const batches = new Map();
  function box(x,y,z,w,h,d,color) {
    if (!batches.has(color)) batches.set(color, []);
    const matrix = new T.Matrix4().makeScale(w,h,d);
    batches.get(color).push(matrix.setPosition(x,y,z));
  }
  box(0,-0.5,0,59,1,34,0xa6a49d);
  box(0,0.025,0,57,0.05,3.8,0x71808b);
  box(0,1.1,-17,59,2.2,0.35,0xe5dfd4);
  box(-29.4,0.7,0,0.35,1.4,34,0xe5dfd4);
  const zoneMaterials = [];
  for (const {x,z} of slots) {
    const material = new T.MeshLambertMaterial();
    zoneMaterials.push(material);
    const carpet = new T.Mesh(cube, material);
    carpet.scale.set(17.5,0.1,13);
    carpet.position.set(x,0.09,z);
    scene.add(carpet);
    for (const dx of [-5.8,0,5.8]) {
      for (const dz of [-3.2,3.2]) {
        box(x+dx,1.42,z+dz,4.2,0.21,2.15,0xe7d3b1);
        box(x+dx,0.73,z+dz,2.8,1.4,0.55,0x555c62);
        for (const side of [-1,1]) {
          for (const seat of [-1,1]) {
            box(x+dx+seat,0.8,z+dz+side*1.62,1.05,0.29,0.9,0x33404c);
            box(x+dx+seat,1.22,z+dz+side*1.99,1.05,0.85,0.16,0x46545f);
            box(x+dx+seat,1.95,z+dz+side*0.32,1.17,0.76,0.1,0x293640);
          }
        }
      }
    }
  }
  for (const [color, matrices] of batches) {
    const mesh = new T.InstancedMesh(cube, new T.MeshLambertMaterial({color}), matrices.length);
    matrices.forEach((matrix, i) => mesh.setMatrixAt(i,matrix));
    scene.add(mesh);
  }
  function resize() {
    const {width,height} = stage.getBoundingClientRect();
    if (!width || !height) return;
    const aspect = width / height;
    const half = Math.max(26,38/aspect);
    Object.assign(camera,{left:-half*aspect,right:half*aspect,top:half,bottom:-half});
    camera.updateProjectionMatrix();
    renderer.setSize(width,height,false);
    render();
  }
  new ResizeObserver(resize).observe(stage);
  function view(top) {
    camera.position.set(...(top ? [0,70,0.001] : [29,53,62]));
    camera.lookAt(0,0,0);
    controls.update();
    render();
  }
  view(false);
  resize();
  return {view, paint(plan) {
    plan.forEach((team,i) => zoneMaterials[i].color.set(teams[team][3]));
    render();
  }};
}

export function mountScene(root) {
  let selected = "A", top = false, engine;
  const shell = el("div",{cls:"scene"},root);
  const toolbar = el("div",{cls:"scene-toolbar"},shell);
  const stage = el("div",{cls:"scene-stage"},shell);
  const planSvg = svgEl("svg",{viewBox:"-30 -18 60 36",width:"100%",height:"100%",role:"img"},stage);
  const readout = el("div",{cls:"office-readout","attrs":{"aria-live":"polite"}},shell);
  function draw(){
    const en = currentLang() === "en";
    toolbar.replaceChildren();
    function button(label,pressed,action) {
      const b = el("button",{cls:"seg-btn",text:label,attrs:{type:"button","aria-pressed":pressed}},toolbar);
      b.onclick = () => { action(); draw(); toolbar.children[b.dataset.index]?.focus(); };
      b.dataset.index = toolbar.children.length - 1;
    }
    for (const key of Object.keys(plans)) button("Plan "+key,key === selected,() => {selected = key;});
    if (engine) {
      button("3D",!top,() => {top=false;engine.view(false);});
      button(en ? "Floor plan" : "Planta",top,() => {top=true;engine.view(true);});
    }
    planSvg.replaceChildren();
    planSvg.setAttribute("aria-label",en ? "Office floor plan" : "Planta de la oficina");
    const plan = plans[selected];
    plan.forEach((team,i) => {
      const {x,z} = slots[i];
      svgEl("rect",{x:x-8.6,y:z-6,width:17.2,height:12,rx:0.5,fill:teams[team][3]},planSvg);
      svgEl("text",{x,y:z,"text-anchor":"middle","font-size":2,fill:"#16181d"},planSvg).textContent = teams[team][+en];
    });
    engine?.paint(plan);
    readout.replaceChildren();
    const legend = el("div",{cls:"office-key"},readout);
    plan.forEach((id,i) => {
      const item = el("span",{text:teams[id][+en]},legend);
      item.style.borderColor = teams[id][3];
      item.title = (en ? "Zone " : "Zona ")+(i+1);
    });
    const labels = en ? ["Mean one-way walk","Daily round trips","People to relocate"] :
      ["Distancia media de ida","Recorrido diario de ida y vuelta","Personas que cambian de zona"];
    const figures = el("dl",{cls:"office-values"},readout);
    metrics(plan).forEach((value,i) => {
      const cell = el("div",{},figures);
      el("dt",{text:labels[i]},cell);
      const number = value.toLocaleString(en?"en-US":"es-CL",{maximumFractionDigits:1});
      el("dd",{text:number+[" m"," km",""][i]},cell);
    });
    el("p",{text:en ? "Fictional office. Each visit follows the central corridor. The average weights each team pair by its daily visits." : "Oficina ficticia. Cada visita pasa por el pasillo central. La distancia media pondera cada par de equipos por su número de visitas diarias."},readout);
  }
  draw();
  onLangChange(draw);
  (async () => {
    if (!window.THREE) await script("../vendor/three.min.js");
    if (!window.THREE.OrbitControls) await script("../vendor/OrbitControls.js");
    engine = buildOffice(window.THREE,stage);
    planSvg.style.display = "none";
    draw();
  })().catch(() => { stage.querySelector("canvas")?.remove(); });
}
