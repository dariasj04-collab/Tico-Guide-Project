# Tico Guide · Maquetación (PEC 4)

Guía turística de Costa Rica contada por un tico: destinos, rutas y consejos para viajar por el país como un local. Maquetación hecha a mano con **HTML semántico + CSS**, a partir del diseño de Figma de la PEC 3.

- **Sitio publicado:** https://ticoguideproject.vercel.app/
- **Diseño en Figma:** https://www.figma.com/design/E5v1DRZWB5AxgEvnhpmCH1/Tico-Guide-%E2%80%93-Dise%C3%B1o-final?node-id=0-1&t=kFi98xmlpUW54OB8-1

## Arquitectura

```mermaid
flowchart LR
    Diseno[Diseño Figma · PEC 3] --> HTML[Páginas HTML semánticas]
    HTML --> CSS[CSS · css/index.css]
    HTML --> JS[JavaScript · js/index.js]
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
│   └── index.js       # menú móvil
└── media/             # imágenes (.avif, .webp, .jpg) e iconos .svg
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

## Bloques pendientes para la PEC 5

Estos bloques tienen la estructura lista y están marcados con un comentario `<!-- PEC 5 -->` en el HTML:

- **Slider "Diseñá tu ruta"** (Inicio): cambio de foto y paso activo con las flechas.
- **Panel de regiones** (Explora): cambio de región al hacer clic; faltan las regiones 02 a 06.
- **Galería** (Descubre): abrir cada foto en grande.

El menú móvil ya funciona con JavaScript.

## Cómo trabajar

1. Abrí `index.html` con **Live Server** para ver los cambios al guardar.
2. Mantené el HTML **semántico** (`header`, `nav`, `main`, `section`, `footer`) y los nombres de archivos y carpetas en minúsculas, sin números ni espacios.
3. Usá siempre las variables del `:root` para colores, espacios y fuentes.