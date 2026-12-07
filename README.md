# Portafolio de Evidencias — Cómputo en la Nube

Sitio web hecho con **React + Vite**, listo para abrir en Visual Studio Code.

## 🚀 Cómo correrlo

1. Abre esta carpeta en VS Code.
2. Abre una terminal (`Ctrl+ñ` / `Ctrl+``) e instala las dependencias:
   ```bash
   npm install
   ```
3. Levanta el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abre la URL que aparece en la terminal (normalmente `http://localhost:5173`).

## ✏️ Qué editar primero

1. **`src/data/config.js`** — tu nombre, el de tu profesor(a), fecha, carrera, redes, etc. Se usa en la portada y el pie de página.
2. **`src/data/evidencias.js`** — aquí van tus evidencias reales, organizadas por **unidad**. El archivo exporta `unidades`, un arreglo donde cada objeto es una unidad del curso:
   - `id`, `numero`, `nombre` — datos de la unidad (el `id` se usa como ancla, no le pongas espacios ni acentos).
   - `evidencias` — arreglo de tarjetas de esa unidad. Cada tarjeta tiene: `id` (único en todo el archivo, no lo repitas entre unidades), `title`, `date`, `description`, `resultados`, `reflexion`, `archivo` (tu evidencia en PDF), `link` (opcional), `tags`.
   - Pon `isPlaceholder: false` en una tarjeta cuando ya la hayas llenado (así desaparece la etiqueta "✏️ Personaliza esta evidencia").
   - **¿Agregaste una unidad nueva en el curso?** Duplica un objeto completo dentro de `unidades` (con su propio `id`, `numero`, `nombre` y `evidencias: []`) y agrégalo al arreglo. Cada unidad se muestra automáticamente con su encabezado y su propio índice de actividades.
3. Los textos de **Introducción, Objetivos, Reflexión Final y Conclusión** están en `src/components/` (`Introduccion.jsx`, `Objetivos.jsx`, `ReflexionFinal.jsx`, `Conclusion.jsx`) — ya traen un borrador redactado que puedes ajustar a tu propia experiencia.

### 📄 Cómo subir tus evidencias en PDF

Cada tarjeta muestra un botón **"Ver PDF"** que apunta al campo `archivo`. Tienes dos formas de llenarlo:

**Opción A — Guardar el PDF dentro del proyecto (recomendada, no depende de internet):**
1. Copia tu archivo, por ejemplo `actividad1.pdf`, dentro de la carpeta `public/evidencias/`.
2. En `src/data/evidencias.js`, en la evidencia correspondiente, pon:
   ```js
   archivo: '/evidencias/actividad1.pdf',
   ```
   (la ruta siempre empieza con `/evidencias/...`, sin escribir `public`).
3. Al desplegar el sitio (Vercel u otro), el PDF se sube junto con el resto del proyecto y el botón lo abre en una pestaña nueva.

**Opción B — Subir el PDF a un servicio externo (Google Drive, GitHub, etc.):**
1. Sube el PDF a Drive (o donde prefieras) y comparte el enlace como "Cualquiera con el enlace puede ver".
2. Pega esa URL directamente en el campo `archivo`:
   ```js
   archivo: 'https://drive.google.com/file/d/XXXXXXXX/view',
   ```

Puedes usar la Opción A para PDFs que quieras que vivan dentro del propio sitio, y la Opción B si el archivo es muy pesado o ya lo tienes subido en otro lado.

## 🗂️ Estructura del proyecto

```
src/
  data/
    config.js         -> datos generales (nombre, profesor, fechas...)
    evidencias.js      -> arreglo de evidencias (la parte principal del portafolio)
  components/
    Navbar.jsx          -> menú superior con scroll-spy
    Hero.jsx             -> portada
    Indice.jsx           -> índice de secciones
    Introduccion.jsx
    Objetivos.jsx
    Evidencias.jsx        -> grid de evidencias
    EvidenceCard.jsx        -> tarjeta individual de evidencia
    ReflexionFinal.jsx
    Conclusion.jsx
    Anexos.jsx
    Footer.jsx
    BackToTop.jsx
  App.jsx / App.css     -> composición de la página y estilos
  index.css              -> reset y variables globales
```

## 📦 Publicarlo (deploy)

Cuando esté listo, puedes subirlo gratis a **Vercel**:

```bash
npm run build
```

y luego importar el proyecto en [vercel.com](https://vercel.com) (framework preset: **Vite**), o instalar la CLI (`npm i -g vercel` y `vercel`).

## 🎥 Recuerda

Según las indicaciones de la actividad, además del sitio web debes entregar un **video de máximo 3 minutos** (subido a alguna plataforma de hosting/almacenamiento) con su URL depositada en un PDF con tus datos, para subirlo a Educatec.
