# Nuestra Navidad 2026 🎄♡

Calendario de Adviento romántico estático con 24 sorpresas diarias desbloqueadas según la fecha de Ecuador (`America/Guayaquil`), publicado en GitHub Pages:

**URL pública:** https://jorgezh-hub.github.io/nuestra-navidad-2026/

Construido exclusivamente con **HTML, CSS y JavaScript nativo (ES Modules)**, sin frameworks ni herramientas de compilación, con arquitectura modular diseñada para añadir sorpresas independientes cada día.

---

## Estructura del proyecto

```text
.
├── index.html               # Contenedor principal (pantalla de acceso, calendario y modal)
├── README.md                # Documentación técnica y guía de uso
├── AGENTS.md                # Reglas permanentes para agentes de IA (Antigravity, Codex, etc.)
├── css/
│   ├── base.css             # Tokens de tema, reset, fondo navideño, nieve y accesibilidad
│   ├── animations.css       # Keyframes compartidos
│   ├── access.css           # Pantalla romántica de acceso, candado animado y cuestionario
│   └── calendar.css         # Cabecera, cuadrícula de 24 casillas, pie y modal base
├── js/
│   ├── main.js              # Punto de entrada: inicializa nieve, acceso, calendario y sorpresas
│   ├── access.js            # Validación con 5 preguntas, normalización, SHA-256 con sal y sesión
│   ├── calendar.js          # Fecha de Ecuador (America/Guayaquil), casillas y estados
│   └── surprises.js         # Registro central (SURPRISES), carga diferida y limpieza al cerrar
└── days/
    ├── day-01/
    │   └── content.html     # Sorpresa del 1 de diciembre
    ├── day-02/
    │   ├── content.html     # Sorpresa del 2 de diciembre
    │   └── style.css        # Estilos y animaciones aisladas del día 2
    └── day-03/
        ├── content.html     # Sorpresa del 3 de diciembre
        ├── style.css        # Estilos y animaciones aisladas del día 3
        └── script.js        # Intro progresiva (<= 4.2s), botón omitir y limpieza
```

> **Convención para recursos multimedia (`assets/`):** cuando agregues fotografías, audios, íconos o fuentes propias en días futuros, guárdalos en:
> - `assets/images/` (ej. `assets/images/day-04-recuerdo.jpg`)
> - `assets/audio/` (ej. `assets/audio/day-04-cancion.mp3`)
> - `assets/icons/`
> - `assets/fonts/`
>
> No se crean carpetas ni archivos vacíos hasta que existan recursos reales.

---

## Responsabilidad de cada módulo

| Archivo | Responsabilidad |
| --- | --- |
| `index.html` | Estructura semántica de la pantalla de acceso, el calendario y el `<dialog id="modal">`. |
| `css/base.css` | Variables CSS, fondo invernal, nieve, enfoque accesible y soporte `prefers-reduced-motion`. |
| `css/animations.css` | Animaciones reutilizables (`fadeSlideIn`, `fall`, `floatHeart`, `lockFloat`, `lockShake`, `burstFly`, `heartBeatSoft`). |
| `css/access.css` | Diseño móvil-first de la pantalla de acceso, candado SVG, progreso y celebración. |
| `css/calendar.css` | Cuadrícula responsiva de 4 columnas, estados de casillas, botón discreto de cierre de sesión y modal clásico. |
| `js/main.js` | Orquesta el arranque de nieve, pantalla de acceso, calendario y controlador de sorpresas. |
| `js/access.js` | Gestiona las 5 preguntas, mezcla de opciones, validación SHA-256 con sal (Web Crypto API) y persistencia en `localStorage`. |
| `js/calendar.js` | Calcula la fecha real en `America/Guayaquil`, genera las 24 casillas y distingue estados (`locked`, `available`, `pending`). |
| `js/surprises.js` | Mantiene el registro `SURPRISES`, carga bajo demanda HTML/CSS/JS de cada día, aísla estilos por día y limpia temporizadores, eventos y medios al cerrar. |

---

## Cómo ejecutar el proyecto localmente

Al utilizar módulos ES (`type="module"`) y `fetch()` para cargar cada sorpresa bajo demanda, el proyecto **debe ejecutarse desde un servidor HTTP local** (no mediante apertura directa con `file://`).

Desde la raíz del repositorio:

```bash
python3 -m http.server 8000
```

Luego abre en tu navegador:
- Computadora: `http://localhost:8000/`
- Celular en la misma red Wi-Fi: `http://<tu-ip-local>:8000/`

*(También puedes usar `npx serve .` o cualquier servidor estático equivalente.)*

---

## Cómo agregar una nueva sorpresa

1. **Crea la carpeta del día** (ejemplo para el día 4): `days/day-04/`.
2. **Crea `days/day-04/content.html`** envuelto en una clase raíz única (`.day-04`):
   ```html
   <div class="day-04">
     <h2>Título del capítulo</h2>
     <p>Contenido de la carta...</p>
   </div>
   ```
3. *(Opcional)* **Crea `days/day-04/style.css`** con todos los selectores prefijados por `dialog.modal--day-04` o `.day-04` y keyframes con prefijo `day04...` para garantizar aislamiento total. Incluye soporte para `@media (prefers-reduced-motion: reduce)` y pantallas `<= 380px`.
4. *(Opcional)* **Crea `days/day-04/script.js`** si la sorpresa tiene animaciones controladas por JS, juegos o interactividad:
   ```js
   export function init({ container, modal, day, onCleanup }) {
     const timer = setTimeout(() => { /* ... */ }, 1000);
     // Devuelve una función de limpieza (o usa onCleanup(fn))
     return () => clearTimeout(timer);
   }
   ```
5. **Registra el día en `js/surprises.js`** dentro del objeto `SURPRISES`:
   ```js
   4: {
     id: 'day-04',
     title: 'Título del día 4',
     theme: 'modal--day-04', // opcional si usa estilo de modal propio
     html: 'days/day-04/content.html',
     css: 'days/day-04/style.css',     // omitir si no se necesita
     script: 'days/day-04/script.js'   // omitir si no se necesita
   }
   ```

> **Estados automáticos:**
> - **Bloqueada por fecha (`locked`):** días futuros muestran *"Todavía no, mi amor"*.
> - **Disponible (`available`):** día desbloqueado y registrado en `SURPRISES`; carga sus recursos bajo demanda.
> - **En preparación (`pending`):** día desbloqueado sin entrada aún en `SURPRISES`; muestra *"Una sorpresa en camino"*.

---

## Cómo incorporar fotografías, música y videos

Todas las rutas dentro de `days/day-XX/content.html` se resuelven relativas a `index.html`, por lo que funcionan igual en `http://localhost:8000/` y en `https://jorgezh-hub.github.io/nuestra-navidad-2026/`.

### Fotografías
Guarda la imagen optimizada (WebP o JPEG comprimido para móvil) en `assets/images/`:
```html
<img src="./assets/images/day-04-foto.jpg" alt="Descripción del recuerdo" loading="lazy">
```

### Audio local
Guarda el archivo en `assets/audio/`. Al cerrar el modal, `js/surprises.js` pausa y reinicia automáticamente cualquier `<audio>` o `<video>`:
```html
<audio controls preload="none" src="./assets/audio/day-04-melodia.mp3"></audio>
```

### Reproductores de Spotify o YouTube
Usa el `<iframe>` oficial de inserción con `loading="lazy"` y dimensiones responsivas (`width: 100%`). Al cerrar el modal, `js/surprises.js` desmonta automáticamente el `<iframe>` para detener cualquier reproducción en segundo plano:
```html
<iframe
  style="border-radius:12px;width:100%"
  src="https://open.spotify.com/embed/track/ID_DE_CANCION"
  height="152"
  frameborder="0"
  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
  loading="lazy">
</iframe>
```

### Videos
- **Local corto y liviano:** `<video controls playsinline preload="metadata" src="./assets/images/day-04-video.mp4"></video>`
- **YouTube:** `<iframe>` con `allowfullscreen` y `loading="lazy"`.

---

## Cómo probar una sorpresa futura localmente

En producción (GitHub Pages), el calendario siempre usa la fecha real de Ecuador (`America/Guayaquil`).

Para previsualizar una fecha futura **únicamente en tu entorno local** (`localhost` o `127.0.0.1`), agrega el parámetro `?previewDate=AAAA-MM-DD` en la URL:

```text
http://localhost:8000/?previewDate=2026-12-04
```

Este parámetro se ignora por completo fuera de `localhost` / `127.0.0.1`, evitando modificar el código o subir fechas de prueba por error.

---

## Cómo publicar cambios

1. Crea una rama para el nuevo día:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feature/day-04
   ```
2. Implementa y prueba localmente (escritorio y vista móvil, apertura/cierre repetido, consola sin errores ni 404).
3. Haz commit, integra en `main` y publica:
   ```bash
   git add .
   git commit -m "Agrega sorpresa del día 4"
   git checkout main
   git merge --no-ff feature/day-04
   git push origin main
   ```
4. Espera ~1 minuto a que finalice el flujo `pages-build-deployment` de GitHub Pages y verifica `https://jorgezh-hub.github.io/nuestra-navidad-2026/`.

---

## Cómo revertir cambios

- **Volver al respaldo anterior a la arquitectura modular:**
  ```bash
  git checkout backup/pre-modular-v1
  ```
  O para restaurar `main` mediante un nuevo commit seguro (sin reescribir historial ni usar `--force`):
  ```bash
  git checkout main
  git revert -m 1 HEAD
  git push origin main
  ```
- **Revertir un día específico:**
  ```bash
  git log --oneline -n 10
  git revert <hash-del-commit>
  git push origin main
  ```

---

## Limitaciones de privacidad y seguridad en GitHub Pages

- Este sitio utiliza **alojamiento estático público** en GitHub Pages: todo el HTML, CSS, JavaScript y contenido de `days/` es accesible desde el repositorio público y el navegador.
- La pantalla de acceso valida respuestas mediante **hashes SHA-256 con sal única por pregunta** usando Web Crypto API, sin guardar respuestas en texto plano ni enviarlas a servidores externos.
- Esta validación ofrece una **experiencia romántica y ofuscación ligera**, pero **no constituye autenticación criptográficamente segura**: una persona con conocimientos técnicos podría inspeccionar el código fuente, leer los archivos en `days/` o modificar `localStorage`.
- Por esta razón, evita subir información sensible, contraseñas reales o datos personales privados que no deban ser públicos.
