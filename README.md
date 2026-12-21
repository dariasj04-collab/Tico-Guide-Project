# Tico Guide · Maquetación (PEC 4) e interacción con JavaScript (PEC 5)

Guía turística de Costa Rica contada por un tico: destinos, rutas y consejos para viajar por el país como un local. Maquetación hecha a mano con **HTML semántico + CSS**, a partir del diseño de Figma de la PEC 3.

- **Sitio publicado:** https://ticoguideproject.vercel.app/
- **Diseño en Figma:** https://www.figma.com/design/E5v1DRZWB5AxgEvnhpmCH1/Tico-Guide-%E2%80%93-Dise%C3%B1o-final?node-id=0-1&t=kFi98xmlpUW54OB8-1

## Arquitectura

```mermaid
flowchart LR
    Diseno[Diseño Figma · PEC 3] --> HTML[Páginas HTML semánticas]
    HTML --> CSS[CSS · css/index.css]
    HTML --> JS[JavaScript · js/menu.js, carrousel.js, map.js, gallery.js]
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
│   ├── carrousel.js   # slider "Diseñá tu ruta" (Inicio)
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

## Interacciones con JavaScript (PEC 5)

Todo el JavaScript está en archivos externos dentro de `js/`, y cada página carga solo los que necesita. Los eventos se agregan con `addEventListener` (sin `onclick` en el HTML).

| Interacción | Página | Archivo | Cómo funciona |
|---|---|---|---|
| **Menú responsive** | Las 5 | `menu.js` | Desde 820px aparece el botón hamburguesa. Al hacer clic se agrega la clase `popup-menu--active`, que muestra el menú a pantalla completa; la X la quita. |
| **Slider "Diseñá tu ruta"** | Inicio | `carrousel.js` | Las fotos cambian solas cada 3 segundos con `setInterval` y un fundido. Las flechas pasan a la foto siguiente o anterior y reinician el tiempo. El contador y el paso activo cambian junto con la foto. |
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

## Bloques de la PEC 4 terminados

Los bloques que en la PEC 4 quedaron marcados como pendientes ya tienen su HTML, sus estilos y su JavaScript:

- **Slider "Diseñá tu ruta"** (Inicio): cambio automático, flechas, contador y paso activo.
- **Panel de regiones** (Explora): las 6 regiones con su contenido, cambio automático, selección desde la lista y desde el mapa, y puntos del mapa con animación.
- **Galería** (Descubre): visor a pantalla completa con flechas, contador y nombre de la foto.

## Cómo trabajar

1. Abrí `index.html` con **Live Server** para ver los cambios al guardar.
2. Mantené el HTML **semántico** (`header`, `nav`, `main`, `section`, `footer`) y los nombres de archivos y carpetas en minúsculas, sin números ni espacios.
3. Usá siempre las variables del `:root` para colores, espacios y fuentes.