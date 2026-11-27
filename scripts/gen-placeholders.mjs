// Genera imágenes SVG de relleno. Sustituir por fotos reales en public/images/.
import { writeFileSync } from 'node:fs'

const items = [
  ['portada', 'Almería + tecnología', '🌊', ['#0f766e', '#155e75']],
  ['sobre-mi', 'Raúl Jiménez Ortega', '👋', ['#0369a1', '#1e3a8a']],
  ['robotica', 'Robótica y electrónica', '🤖', ['#9a3412', '#7c2d12']],
  ['programacion', 'Programación y videojuegos', '🎮', ['#6b21a8', '#4c1d95']],
  ['maquina-refrescos', 'Máquina de refrescos', '🥤', ['#b91c1c', '#7f1d1d']],
  ['ia-aprender', 'IA para aprender', '🧠', ['#0e7490', '#164e63']],
  ['juegos-educativos', 'Juegos educativos', '♟️', ['#166534', '#14532d']],
  ['curiosidad', 'Curiosidad tecnológica', '💡', ['#a16207', '#78350f']],
  ['hackaton-familia', 'Hackatón en familia', '👨‍👩‍👧', ['#be123c', '#881337']],
  ['hack-for-good', 'Hack for Good', '🌍', ['#047857', '#064e3b']],
  ['estudiantes', 'Estudiantes y profesionales', '🎓', ['#1d4ed8', '#1e3a8a']],
  ['tecnotardeo', 'Tecnotardeo / Tecnotapas', '🍺', ['#b45309', '#7c2d12']],
  ['arbol-genealogico', 'Árbol genealógico', '🌳', ['#4d7c0f', '#3f6212']],
  ['almeria-50', 'Almería de los años 50', '🗺️', ['#78716c', '#44403c']],
  ['conectados', 'Conectados y vulnerables', '📱', ['#be185d', '#831843']],
  ['control-parental', 'Acceso seguro y control parental', '🔒', ['#4338ca', '#312e81']],
]

for (const [slug, title, emoji, [c1, c2]] of items) {
  // La portada es apaisada y sin texto grande: va de fondo detrás del título.
  const cover = slug === 'portada'
  const w = cover ? 1920 : 1200
  const h = cover ? 1080 : 1600
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <g fill="#ffffff" opacity="0.07">
    ${Array.from({ length: 10 }, (_, i) => `<circle cx="${(i * 231) % w}" cy="${(i * 417) % h}" r="${120 + i * 18}"/>`).join('\n    ')}
  </g>
  ${cover
    ? `<text x="40" y="${h - 36}" font-size="26" font-family="Helvetica, Arial, sans-serif" fill="#fff" opacity="0.35">imagen de portada pendiente · ${slug}</text>`
    : `<text x="${w / 2}" y="880" font-size="58" font-family="Helvetica, Arial, sans-serif" font-weight="700" fill="#fff" text-anchor="middle">${title}</text>
  <text x="${w / 2}" y="950" font-size="34" font-family="Helvetica, Arial, sans-serif" fill="#fff" opacity="0.7" text-anchor="middle">imagen pendiente · ${slug}</text>`}
</svg>`
  writeFileSync(new URL(`../public/images/${slug}.svg`, import.meta.url), svg)
}
console.log(`${items.length} placeholders generados en public/images/`)
