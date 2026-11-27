# Ideas de actividades para Almería

Presentación [Slidev](https://sli.dev/) con 14 propuestas de actividades tecnológicas y educativas.
El contenido original está en [`iniciativas.md`](iniciativas.md); la presentación vive en [`slides.md`](slides.md).

## ⚠️ Importante: el nombre de la carpeta no puede llevar tilde

Vite (el motor de Slidev) **falla al compilar si la ruta contiene caracteres acentuados**.
Renombra la carpeta antes de trabajar:

```bash
mv ~/workspace/ideas-actividades-almería ~/workspace/ideas-actividades-almeria
```

## Uso

```bash
npm install
npm run dev        # http://localhost:3030
npm run build      # genera dist/ con base /ideas-actividades-almeria/
npm run build:local  # genera dist/ para servir en la raíz
npm run export     # exporta a PDF
```

## Imágenes

Las fotos reales viven en `public/images/fotos/` (procesadas desde `imgs/` con
recorte/rotación y reescaladas a 1800px). El resto de slides usan **placeholders SVG**
de `public/images/`, generados con `npm run placeholders`. Para sustituir una:

1. Deja la foto en `public/images/` (p. ej. `robotica.jpg`). Vertical (~3:4) para las
   slides de iniciativa, apaisada (16:9) para la portada.
2. Cambia la ruta en el `image:` de esa slide en `slides.md`:
   `image: /images/robotica.svg` → `image: /images/robotica.jpg`

El QR de la slide de contacto se regenera con `npm run qr`.

## Estructura

1. Portada · 2. Hola, soy Raúl (retrato + bio + línea temporal, clicable para ampliar) ·
3. Esto ya ha pasado en otros sitios (collage) · 4. Qué busco · 5. Índice ·
6-20. Las 15 iniciativas · 21. Contacto

La línea temporal es `public/images/fotos/comunidades-timeline.png` (reescalada x2 desde
`imgs/My Community Journey.png`).

El collage de la slide 4 se regenera con el bloque de PIL documentado en el historial:
toma 8 fotos de `public/images/fotos/` y las compone en `collage.jpg` (4x2, celdas 480x330).

## Navegación

- `routeAlias` en cada slide + `<Link to="alias">` para el índice y las "relacionadas".
- `global-bottom.vue` pinta la barra inferior con accesos a Índice y Contacto
  (oculta en portada e índice; si añades o quitas slides antes del índice,
  ajusta los números en ese fichero).

## Despliegue en GitHub Pages

1. Crea el repo **`ideas-actividades-almeria`** y haz push de `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. El workflow [`deploy.yml`](.github/workflows/deploy.yml) compila y publica en cada push.

Queda en `https://<usuario>.github.io/ideas-actividades-almeria/`.

### Fotos ya montadas

| Slide | Foto | Crédito |
|---|---|---|
| Portada | niño con gafas VR | Open South Code |
| Robótica | taller con micro:bit (recorte) | — |
| Programación y videojuegos | peque programando con bloques | — |
| Máquina de refrescos | montando la caja con silicona | — |
| Curiosidad tecnológica | aula con familias | — |
| IA para aprender | charla en Novaschool (recorte del collage) | — |
| Juegos educativos | niños jugando a cartas | elpais.com |
| Hackatón en familia | aula Technovation Families (rotada 180º) | — |
| Hack for Good | mapatón en un café | wiki.openstreetmap.org |
| Estudiantes y profesionales | coloquio en círculo | Ángel Squembri |
| Tecnotardeo | mesa larga en Casa Mingo | — |
| Árbol genealógico | paneles de árboles familiares | — |
| Almería de los 50 | vuelo americano sobre Almería | — |
| Conectados y vulnerables | cartel de la charla (`backgroundSize: contain`) | — |
| Acceso seguro y control parental | ilustración de familia con tablet | — |
| Prensa (miniaturas) | recortes de La Voz de Almería (2022 y 2025) | La Voz de Almería |

Ya no queda ninguna slide con placeholder de imagen. El único hueco pendiente es el **vídeo** de la slide "Hola, soy Raúl".
