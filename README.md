# ReComplex Kft. — recomplex.hu

## Környezetek és telepítés (Vercel: omtg-projects/recomplex)

| Ág | Környezet | Domain | Tartalom |
|---|---|---|---|
| `preview` | Preview | teszt.recomplex.hu | Teljes oldal, access kóddal védve (`middleware.js`) |
| `main` | Production | recomplex.hu | „Hamarosan” oldal (`node build.mjs --coming-soon`) |

- A fejlesztés a `preview` ágon megy, minden push kimegy a teszt oldalra.
- Teszt belépés: a `middleware.js` belépő oldalt mutat minden nem-production
  kérésnél. A kód felülírható a Vercel `ACCESS_CODE` környezeti változójával (Preview).
- **Élesítés** (kézzel): `preview` → `main` merge, majd a `vercel.json`-ban a
  `buildCommand` legyen `node build.mjs` (a `--coming-soon` kapcsoló nélkül).

## Szezonális réteg (`assets/js/season.js`)
- Évszakok: tél (dec–feb), tavasz (márc–máj), nyár (jún–aug), ősz (szept–nov).
- Események 1 héttel az ünnep előtt indulnak: újév (dec. 27. – jan. 2.), Valentin-nap, március 15.,
  húsvét (nagypéntek előtt 1 héttől húsvéthétfőig, évente számolva), anyák napja (május 1. vasárnapja),
  pünkösd, augusztus 20., október 23., halloween, Mikulás, karácsony (dec. 17–26.).
- A teszt oldalon lebegő ✦ gomb: évszak, esemény és animáció kézi váltása (localStorage-ban marad).
- Háttérképek: `assets/img/season/bg-<téma>.webp` (+ `-m` mobil változat), fotórealisztikus, generált képek
  (Gemini 3.1 Flash Image / „Nano Banana”, Figma). A két szélen teljes színben látszanak, középen fátyol.
- Új évszak- vagy ünnepi design: a `TEMA` objektumban kell bővíteni (színek, kép, részecskék, díszek).

## Verziózás
- A verzió a `package.json`-ban van, a leírás a `CHANGELOG.md`-ben.
- Commit üzenet formája: `v1.4.3: rövid leírás`.
- A footer kis betűkkel mutatja: `v<verzió> · <ág> · <commit>`.

---

# ReComplex Kft — landing de recomplex.hu

Sitio estático (HTML + CSS + JS, sin dependencias ni build step) para **recomplex.hu**.
Cuatro idiomas con URL propia: **EN** (raíz), **HU** (`/hu/`), **RO** (`/ro/`), **ES** (`/es/`),
y un aviso legal por idioma (`/legal/`, `/legal/hu/`, `/legal/ro/`, `/legal/es/`).

La landing explica **qué es ReComplex**, **por qué Departify** y **por qué ahora**, y termina
en una llamada a la acción: pedir demo. El bloque de inversores va después, como segunda vía.

---

## Puesta en marcha

```bash
npm run build     # genera dist/
npm start         # build + servidor local en http://127.0.0.1:4180
npm run serve     # solo servidor (sin rebuild)
```

Sin `npm install`: el proyecto no tiene dependencias. Node 18 o superior.

## Repositorio y despliegue

**Repo público:** https://github.com/devopvila-hue/recomplex (rama `main`).
**Sitio en vivo (GitHub Pages):** https://devopvila-hue.github.io/recomplex/

Cada `push` a `main` dispara `.github/workflows/pages.yml`, que compila y publica
automáticamente en GitHub Pages. El workflow es el que crea y actualiza el sitio: no hay
que hacer nada más que subir cambios.

Las rutas internas del sitio son **relativas**, así que el mismo build vale para la raíz
del dominio (`recomplex.hu/`) y para una subcarpeta (`/recomplex/`). Eso permite publicar
en GitHub Pages hoy y apuntar `recomplex.hu` al mismo repo mañana sin tocar nada.

Si prefieres Vercel: build command `npm run build`, output directory `dist`, y el
auto-deploy se conecta al push a `main` desde el panel.

## Publicar en recomplex.hu

`dist/` contiene el sitio completo y estático. Súbelo tal cual a la raíz del dominio:

```
dist/index.html          → https://recomplex.hu/
dist/hu/index.html       → https://recomplex.hu/hu/
dist/ro/index.html       → https://recomplex.hu/ro/
dist/es/index.html       → https://recomplex.hu/es/
dist/legal/index.html    → https://recomplex.hu/legal/
dist/assets/…            → CSS, JS, logo, favicon, tarjetas OG
dist/robots.txt, sitemap.xml
```

Cualquier hosting estático vale (Netlify, Vercel, Cloudflare Pages, nginx, un contenedor
cualquiera…). **Sin Docker ni build en el servidor**: copia `dist/` y ya está.

Las rutas son absolutas desde la raíz del dominio (`/assets/…`), así que el sitio **no**
funciona abriendo el HTML con doble clic: hace falta servirlo por HTTP.

## Editar el contenido

Todo el texto vive en `content/<idioma>.js` (EN, HU, RO, ES). Son objetos JS planos con la
misma estructura: se edita el texto, se ejecuta `npm run build` y listo.

Las cadenas del deck de Departify se han reutilizado literalmente para que la landing y el
deck hablen con la misma voz en los cuatro idiomas.

```
content/en.js  →  maestro en inglés
content/es.js  →  España
content/ro.js  →  Romania
content/hu.js  →  Hungría
```

La maquetación está en `templates/page.mjs` (landing) y `templates/legal.mjs` (aviso legal);
el sistema visual, en `assets/css/site.css`; el comportamiento, en `assets/js/site.js`.

## Tarjetas Open Graph

`assets/img/og-{en,hu,ro,es}.png` (1200×630) son las previsualizaciones que se ven al
compartir el enlace. Para regenerarlas tras cambiar el hero:

```bash
python3 scripts/og.py     # requiere Pillow
```

Las fuentes (Space Grotesk e IBM Plex Mono, licencia SIL OFL) están en `scripts/fonts/`.

---

## Decisiones de diseño

| | |
|---|---|
| **Dirección** | **A · Blanco editorial**: papel blanco, tinta `#0b1b2b`, hairlines `#e4e9ef` y una sola banda gris muy clara para los datos. Sin fondo oscuro ni degradados. |
| **Color** | Verde `#1f6b3a` para todo lo textual (5,5:1 sobre blanco), lima `#9bd22b` solo como relleno (subrayados, badges), naranja únicamente en la «Re» del logotipo. |
| **Tipografía** | Space Grotesk (display), IBM Plex Sans (texto), IBM Plex Mono (rótulos, datos y bloques legales). Deliberadamente distintas de las de departify.app para que ReComplex no se confunda con su producto. |
| **Idea central** | La cola de aprobaciones del hero: el visitante puede pulsar «OK» y ve cómo el trabajo sale hacia fuera solo cuando alguien lo aprueba. Es la promesa del producto, jugada en el primer pantallazo. |
| **Titular** | Partido en dos líneas: la primera en tinta, la segunda en verde. |

Contraste medido con WCAG 2.1: el botón primario es tinta con texto blanco (15,6:1) y el
verde de acento da 5,5:1 sobre papel. Todo el texto pequeño pasa 4,5:1.

El sistema de color se convirtió con `scripts/tema-claro.py` (sustituciones verificadas una a
una sobre el CSS original, por si quieres volver atrás: `/tmp` no, pero el CSS está en git).

## Accesibilidad y comportamiento

- Navegación por teclado, `focus-visible` visible, enlace de salto al contenido.
- `prefers-reduced-motion` respetado: sin animaciones ni revelados.
- **La página se lee entera sin JavaScript**: el revelado por scroll solo se activa si hay JS
  (clase `js` en `<html>`), así que sin él nada queda invisible.
- Responsive verificado a 390 / 780 / 1440 px, sin desbordamiento horizontal.
- `hreflang` completo en las cuatro versiones + `x-default`.

---

## Antes de publicar: qué hay que confirmar

El aviso legal está redactado con los datos que nos diste, pero hay puntos que **no se pueden
inventar** y que deben revisarse:

1. **Proveedor de alojamiento**: el aviso dice «nuestro proveedor de alojamiento» sin nombrarlo.
   Ponle nombre y país (y quién es el responsable del tratamiento).
2. **Analítica**: la web no lleva cookies ni analítica. Si vas a meter algo (Plausible,
   Matomo, GA…), hay que añadir el consentimiento previo y el aviso correspondiente.
3. **Retención y base legal**: concretadas en el RGPD del aviso. Conviene que las valide tu
   asesor/a.
4. **Revisión jurídica**: el texto-Hungaro (MIVATV), el español (LSSI) y el rumano (ley
   39/2008) son orientativos; una persona letrada debería confirmarlos.
5. **Formulario de contacto**: ahora el CTA abre el correo (`hello@recomplex.hu`) con asunto
   y cuerpo preescritos. Si prefieres un formulario en la web, hay que decidir dónde se
   procesan esos datos (formulario → correo, Tally, Formspree…) y actualizar el aviso.
6. **Dominio y correo**: el sitio asume `recomplex.hu` y `hello@recomplex.hu`. Si el
   formulario acaba en otra dirección, ajusta `content/*.js` y `templates/parts.mjs`.

## Estructura

```
.
├── build.mjs              genera dist/
├── server.mjs             servidor estático local (sin dependencias)
├── content/               textos de los 4 idiomas
├── templates/             maquetación HTML
├── assets/                css, js, img (logo, favicon, OG)
├── scripts/               generación de tarjetas OG
└── dist/                  ← esto es lo que se sube al servidor
```

## Nyelvek (i18n)

- Magyar a gyökérben, angol `/en/`, német `/de/`, spanyol `/es/`.
- Forrás a magyar oldal: a build a kész HTML szövegeit cseréli az `i18n/<nyelv>.json` szótárból (kulcs = magyar szöveg).
- Új vagy módosított magyar szöveg után: `node build.mjs` → az `i18n/_hianyzo.json` listázza, mit kell lefordítani. `node build.mjs --gyujt` az összes magyar szöveget kiírja az `i18n/_magyar.json` fájlba.
- Márkanevek, címek: `i18n/_marad.json` (minden nyelven változatlan).
