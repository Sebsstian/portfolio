# Portfolio — Sebastián Saavedra

Sitio personal de una página, bilingüe (ES/EN), sin framework ni dependencias.
HTML, CSS y JavaScript planos.

**Producción:** https://sebastian-saavedra-mu.vercel.app

## Estructura

```
index.html          Contenido en español + marcado semántico
css/
  tokens.css        Design tokens: color, tipografía, espaciado
  ...
  demos.css         Índice del hero, vitrinas y controles compartidos
  demo-dashboard.css  Tablero (SVG, tokens --viz-*)
  demo-app.css      Teléfono de la demo de app (UI clara a propósito)
  demo-scene.css    Modelo 3D y su plano SVG de respaldo
js/
  i18n.js           Diccionario de traducciones al inglés; emite "langchange"
  main.js           Interacciones y cambio de idioma
  demos/            Demos interactivas (módulos ES, datos ficticios)
    index.js        Entrada: monta cada [data-demo] al acercarse al viewport
    util.js         Utilidades compartidas (DOM, formato, PRNG con semilla)
    dashboard.js    Tablero de People Analytics en SVG
    dashboard-data.js  Datos ficticios con semilla, textos y cálculo de KPI
    app.js          App de ideas de mejora en un marco de teléfono
    scene.js        Modelo 3D: controles, carga diferida de three.js, respaldo
    office-layout.js  Distribuciones ficticias de oficina y cálculo de distancias
  vendor/           three.js r128 y OrbitControls (MIT), servidos localmente
img/
  *.webp            Imágenes optimizadas que se sirven
  *.jpg             Versiones de respaldo
  gen/              Originales sin optimizar (excluidos del despliegue)
vercel.json         Headers de seguridad, CSP y caché
```

## Cómo funciona el bilingüe

El **español vive en el HTML**. El **inglés vive en `js/i18n.js`**, indexado por el atributo
`data-i18n` de cada elemento:

```html
<span data-i18n="edu.lic.title">Licenciado en Áreas de la Ingeniería</span>
```

```js
"edu.lic.title": "Bachelor's Degree in Engineering",
```

> **Regla:** todo cambio de texto se hace en los dos lugares. Editar solo el HTML deja el inglés
> desactualizado sin que se note, porque la página se ve bien en español.

## Demos interactivas

Las tres demos (tablero, app y modelo 3D) usan **solo datos ficticios** y no copian ningún
sistema, layout ni regla interna real. three.js (~600 KB) se descarga únicamente cuando el
modelo 3D se acerca a la pantalla; mientras tanto, y si no hay WebGL, se ve un plano SVG
generado con los mismos datos del layout.

Al editar un módulo de `js/demos/`, subir también el `?v=` de `index.js` en el HTML: los
módulos importados no llevan versión y dependen de la revalidación (`max-age=0`).

## Desarrollo local

No hay build. Basta con servir la carpeta:

```bash
python3 -m http.server 8000
```

Los headers de seguridad y la CSP los aplica Vercel en producción, no el servidor local.

## Despliegue

**Automático.** El proyecto de Vercel está conectado a este repositorio:

| Acción | Resultado |
|---|---|
| `git push` a `main` | Despliegue a **producción** |
| `git push` a otra rama | Despliegue de **preview** con URL propia |
| Pull request | Preview automático comentado en el PR |

No hace falta correr nada a mano. Para forzar un despliegue sin commit:

```bash
vercel --yes          # preview
vercel --prod --yes   # producción
```

## Seguridad

`vercel.json` define CSP estricta (`script-src 'self'`, sin inline), HSTS, `X-Frame-Options: DENY`,
`nosniff` y `Permissions-Policy` restrictiva. Al agregar scripts o recursos externos hay que
actualizar la CSP o serán bloqueados sin error visible.
