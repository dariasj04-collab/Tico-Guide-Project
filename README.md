<a id="español"></a>

[English version](#english)

# Tico Guide · Proyecto final

Guía turística de Costa Rica contada por un tico: destinos, rutas y consejos para viajar por el país como un local. Maquetación hecha a mano con **HTML semántico + CSS**, a partir del diseño de Figma de la PEC 3.

- **Sitio publicado:** https://ticoguideproject.vercel.app/
- **Diseño en Figma:** https://www.figma.com/design/E5v1DRZWB5AxgEvnhpmCH1/Tico-Guide-%E2%80%93-Dise%C3%B1o-final?node-id=0-1&t=kFi98xmlpUW54OB8-1

## Arquitectura

```mermaid
flowchart LR
    Diseno[Diseño Figma · PEC 3] --> HTML[Páginas HTML semánticas]
    HTML --> CSS[CSS · css/index.css]
    HTML --> JS[JavaScript · js/menu.js, carousel.js, map.js, gallery.js]
    HTML --> Media[media · imágenes / iconos]
```

## Páginas y navegación

```mermaid
flowchart TD
    Inicio[Inicio · index.html] --> Explora[Explora · explora.html]
    Inicio --> Planifica[Planifica · planifica.html]
    Inicio --> Muevete[Muévete · muevete.html]
    Inicio --> Descubre[Descubre · descubre.html]
    Explora <--> Planifica
    Planifica <--> Muevete
    Muevete <--> Descubre
```

Todas las páginas comparten el mismo header (con menú de navegación a las 5 páginas) y el mismo footer.

| Página | Contenido |
|---|---|
| **Inicio** | Hero, buscador (interés, región y duración), destinos recomendados y bloque "Diseñá tu ruta" con slider |
| **Explora** | Hero, panel de regiones con mapa y destinos recomendados |
| **Planifica** | Hero, itinerarios sugeridos y propuestas según los días de viaje |
| **Muévete** | Hero, tipos de transporte, trayectos populares ("¿Cómo llego?") y consejos |
| **Descubre** | Hero, historia y cultura con galería, gastronomía y naturaleza, parques nacionales y turismo responsable |

## Estructura

```
Tico-Guide-Project/
├── index.html
├── explora.html
├── planifica.html
├── muevete.html
├── descubre.html
├── css/
│   └── index.css      # root (variables) + estilos de todo el sitio
├── js/
│   ├── menu.js        # menú móvil (las 5 páginas)
│   ├── carousel.js   # slider "Diseñá tu ruta" (Inicio)
│   ├── map.js         # mapa de regiones (Explora)
│   └── gallery.js     # visor de la galería (Descubre)
```

## Componentes reutilizables

Todas las medidas, colores y fuentes salen de las variables del `:root` (colores, `--size-*`, `--radius-*`, `--font-*`). Las clases siguen la metodología **BEM**.

- **Botones** `.btn` con variantes `--green`, `--light` y `--outline`.
- **Etiquetas** `.tag` con variantes `--mint`, `--pink` y `--yellow`, agrupadas con `.tag-group`.
- **Enlace con flecha** `.link-arrow`.
- **Forma decorativa** `.shape` (foto + bloque coral + círculo amarillo) con variantes `--large` y `--small`.
- **Tarjetas** de destino, itinerario, transporte, trayecto y consejo, con la misma estructura de imagen + contenido.
- **Header** con menú de escritorio y menú móvil (`.popup-menu`), y **footer** común a las 5 páginas.
- **Contenedores** `.block` (ancho máximo de 964px) y `.section`.

## Cambios respecto al diseño

- Se usan las medidas del `:root` aunque no coincidan al píxel con Figma, para mantener una escala de espaciados consistente.
- Se agregaron estados **hover** en enlaces y botones, y un trazo animado en el menú.
- Se adaptó el diseño a **móvil**: menú hamburguesa desde 820px y tarjetas en una columna.
- Algunas fotos se cambiaron por otras más acordes al contenido de cada sección (Planifica, Muévete, Explora y la galería de Descubre).
- Las imágenes se optimizaron (máximo 2000px y menos de 900 KB) y se sirven en `.avif`, `.webp` y `.jpg`.

## Interacciones con JavaScript

Todo el JavaScript está en archivos externos dentro de `js/`, y cada página carga solo los que necesita. Los eventos se agregan con `addEventListener` (sin `onclick` en el HTML).

| Interacción | Página | Archivo | Cómo funciona |
|---|---|---|---|
| **Menú responsive** | Las 5 | `menu.js` | Desde 820px aparece el botón hamburguesa. Al hacer clic se agrega la clase `popup-menu--active`, que muestra el menú a pantalla completa; la X la quita. |
| **Slider "Diseñá tu ruta"** | Inicio | `carousel.js` | Las fotos cambian solas cada 3 segundos con `setInterval` y un fundido. Las flechas pasan a la foto siguiente o anterior y reinician el tiempo. El contador y el paso activo cambian junto con la foto. |
| **Mapa de regiones** | Explora | `map.js` | Las 6 regiones están en un array de objetos. La tarjeta se escribe con `innerHTML` y cambia sola cada 3 segundos. Se puede elegir una región desde la lista o desde los puntos del mapa, y los tres se mantienen sincronizados. |
| **Galería (lightbox)** | Descubre | `gallery.js` | El botón de ampliar abre la foto en un visor a pantalla completa, con su nombre y un contador. Las flechas pasan de una foto a otra y la X cierra el visor. |

Además, el botón **Buscar** del buscador de Inicio lleva a los itinerarios de Planifica (con el `action` del formulario, sin JavaScript).

### Flujo del slider y el mapa

```mermaid
flowchart LR
    Carga[Carga de la página] --> Mostrar[Mostrar foto o región según index]
    Mostrar --> Timer[setInterval cada 3 s]
    Timer --> Siguiente[index + 1, vuelve a 0 al final]
    Siguiente --> Mostrar
    Clic[Clic en flecha, lista o mapa] --> Cambiar[Cambiar index y reiniciar el tiempo]
    Cambiar --> Mostrar
```

## Mejoras del proyecto final

- **Iconos:** pasaron de la librería Remixicon a `symbol` y `<use>`.
- **Imágenes:** cada `<picture>` carga una foto más pequeña en móvil con `media`, y las que no salen en la primera pantalla usan `loading="lazy"`.
- **Accesibilidad:** `title` en enlaces y botones, `alt` en todas las imágenes, y estados hover y active.
- **JavaScript:** los clics usan funciones con nombre.
- **Lighthouse (Inicio publicado):** 98 en rendimiento en móvil y 100 en computadora; 100 en accesibilidad, buenas prácticas y SEO.

## Cómo trabajar

1. Abrí `index.html` con **Live Server** para ver los cambios al guardar.
2. Mantené el HTML **semántico** (`header`, `nav`, `main`, `section`, `footer`) y los nombres de archivos y carpetas en minúsculas, sin números ni espacios.
3. Usá siempre las variables del `:root` para colores, espacios y fuentes.

## Uso de IA

Usé Claude (IA) para resolver dudas de JavaScript en el mapa, el slider y la galería, sobre todo con lo que no vimos en clase y para conectar las partes del código. También me ayudó a redactar el README a partir de mis explicaciones, a traducirlo al inglés. El menú está hecho a partir del ejemplo de clase.

En el proyecto final también me ayudó a revisar la web con la rúbrica, a generar las fotos para móvil, a ordenar, corregir la memoria.

---

<a id="english"></a>

# Tico Guide · Final project

[Versión en español](#español)

A travel guide to Costa Rica told by a local: destinations, routes and tips to travel around the country like a "tico". Hand-coded layout with **semantic HTML + CSS**, based on the Figma design from PEC 3.

- **Live site:** https://ticoguideproject.vercel.app/
- **Figma design:** https://www.figma.com/design/E5v1DRZWB5AxgEvnhpmCH1/Tico-Guide-%E2%80%93-Dise%C3%B1o-final?node-id=0-1&t=kFi98xmlpUW54OB8-1

## Architecture

```mermaid
flowchart LR
    Design[Figma design · PEC 3] --> HTML[Semantic HTML pages]
    HTML --> CSS[CSS · css/index.css]
    HTML --> JS[JavaScript · js/menu.js, carousel.js, map.js, gallery.js]
    HTML --> Media[media · images / icons]
```

## Pages and navigation

```mermaid
flowchart TD
    Inicio[Inicio · index.html] --> Explora[Explora · explora.html]
    Inicio --> Planifica[Planifica · planifica.html]
    Inicio --> Muevete[Muévete · muevete.html]
    Inicio --> Descubre[Descubre · descubre.html]
    Explora <--> Planifica
    Planifica <--> Muevete
    Muevete <--> Descubre
```

All pages share the same header (with a navigation menu to the 5 pages) and the same footer.

| Page | Content |
|---|---|
| **Inicio** (Home) | Hero, search form (interest, region and duration), recommended destinations and the "Diseñá tu ruta" block with a slider |
| **Explora** (Explore) | Hero, regions panel with a map, and recommended destinations |
| **Planifica** (Plan) | Hero, suggested itineraries and options based on the days of the trip |
| **Muévete** (Get around) | Hero, types of transport, popular routes ("¿Cómo llego?") and tips |
| **Descubre** (Discover) | Hero, history and culture with a gallery, food and nature, national parks and responsible tourism |

## Structure

```
Tico-Guide-Project/
├── index.html
├── explora.html
├── planifica.html
├── muevete.html
├── descubre.html
├── css/
│   └── index.css      # root (variables) + styles for the whole site
├── js/
│   ├── menu.js        # mobile menu (all 5 pages)
│   ├── carousel.js   # "Diseñá tu ruta" slider (Inicio)
│   ├── map.js         # regions map (Explora)
│   └── gallery.js     # gallery viewer (Descubre)
```

## Reusable components

All sizes, colors and fonts come from the `:root` variables (colors, `--size-*`, `--radius-*`, `--font-*`). Class names follow the **BEM** methodology.

- **Buttons** `.btn` with the variants `--green`, `--light` and `--outline`.
- **Tags** `.tag` with the variants `--mint`, `--pink` and `--yellow`, grouped with `.tag-group`.
- **Arrow link** `.link-arrow`.
- **Decorative shape** `.shape` (photo + coral block + yellow circle) with the variants `--large` and `--small`.
- **Cards** for destinations, itineraries, transport, routes and tips, all with the same image + content structure.
- **Header** with a desktop menu and a mobile menu (`.popup-menu`), and a **footer** shared by the 5 pages.
- **Containers** `.block` (964px max width) and `.section`.

## Changes from the design

- The `:root` sizes are used even when they don't match Figma pixel by pixel, to keep a consistent spacing scale.
- **Hover** states were added to links and buttons, plus an animated underline in the menu.
- The design was adapted to **mobile**: hamburger menu from 820px and cards in one column.
- Some photos were replaced with others that fit the content of each section better (Planifica, Muévete, Explora and the Descubre gallery).
- Images were optimized (2000px max and under 900 KB) and served as `.avif`, `.webp` and `.jpg`.

## JavaScript interactions

All the JavaScript is in external files inside `js/`, and each page loads only the files it needs. Events are added with `addEventListener` (no `onclick` in the HTML).

| Interaction | Page | File | How it works |
|---|---|---|---|
| **Responsive menu** | All 5 | `menu.js` | From 820px the hamburger button appears. Clicking it adds the `popup-menu--active` class, which shows the full screen menu; the X removes it. |
| **"Diseñá tu ruta" slider** | Inicio | `carousel.js` | Photos change on their own every 3 seconds with `setInterval` and a fade. The arrows move to the next or previous photo and restart the timer. The counter and the active step change together with the photo. |
| **Regions map** | Explora | `map.js` | The 6 regions are stored in an array of objects. The card is written with `innerHTML` and changes on its own every 3 seconds. A region can be selected from the list or from the map markers, and all three stay in sync. |
| **Gallery (lightbox)** | Descubre | `gallery.js` | The expand button opens the photo in a full screen viewer, with its name and a counter. The arrows move between photos and the X closes the viewer. |

Also, the **Buscar** (Search) button in the Inicio search form takes the user to the Planifica itineraries (with the form `action`, no JavaScript).

### Slider and map flow

```mermaid
flowchart LR
    Load[Page load] --> Show[Show photo or region by index]
    Show --> Timer[setInterval every 3 s]
    Timer --> Next[index + 1, back to 0 at the end]
    Next --> Show
    Click[Click on arrow, list or map] --> Change[Change index and restart the timer]
    Change --> Show
```

## Final project improvements

- **Icons:** moved from the Remixicon library to `symbol` and `<use>`.
- **Images:** each `<picture>` loads a smaller photo on mobile with `media`, and images below the first screen use `loading="lazy"`.
- **Accessibility:** `title` on links and buttons, `alt` on all images, and hover and active states.
- **JavaScript:** clicks use named functions.
- **Lighthouse (published home page):** 98 performance on mobile and 100 on desktop; 100 in accessibility, best practices and SEO.

## How to work on the project

1. Open `index.html` with **Live Server** to see the changes when saving.
2. Keep the HTML **semantic** (`header`, `nav`, `main`, `section`, `footer`) and file and folder names in lowercase, with no numbers or spaces.
3. Always use the `:root` variables for colors, spacing and fonts.

## AI use

I used Claude (AI) to solve JavaScript doubts in the map, the slider and the gallery, mostly with things we didn't see in class and to connect the parts of the code. It also helped me write the README from my explanations, translate it into English. The menu is based on the class example.

In the final project it also helped me review the site against the rubric, generate the mobile photos, and organize, correct the project report.