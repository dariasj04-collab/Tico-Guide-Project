# Tico Guide – instrucciones para Claude

Proyecto final de Diseño y Desarrollo Web. Entrega: 1 de diciembre de 2026.

## Regla principal
La maquetación la hago yo a mano. Claude sólo revisa, explica y sugiere,
pero NO edita mis archivos ni escribe páginas o secciones completas.
Como mucho, fragmentos cortos de ejemplo para explicar algo.

## Estructura
- 5 páginas: index.html, explora.html, planifica.html, muevete.html, descubre.html
- css/ (root + estilos), media/ (imágenes)

## Reglas de diseño
- Todas las medidas salen del root (css): colores, --size-*, --radius-*, --font-*.
- Lienzo 1440px, bloques de 964px (.block), secciones con .section.
- Poppins para títulos, Manrope para texto. h1–h4 con line-height 1.1.
- Menú hamburguesa a partir de 820px.
- Texto siempre verde (--color-green) sobre claro, o crema/amarillo sobre verde.
  El coral solo para decoración, nunca para texto.

## Cuando revises mi código
- Señalá archivo y línea.
- Avisá si uso valores fijos en vez de variables del root.
- Revisá accesibilidad (alt, contraste, áreas táctiles de 44px) y HTML válido.
