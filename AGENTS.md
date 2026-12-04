# AGENTS.md — Instrucciones permanentes para agentes de IA

Estas reglas aplican de forma permanente a **Antigravity, Codex y cualquier otro agente o colaborador** que trabaje en este repositorio (`nuestra-navidad-2026`).

---

## Contexto del proyecto

Calendario de Adviento romántico estático (diciembre 2026) publicado en GitHub Pages (`https://jorgezh-hub.github.io/nuestra-navidad-2026/`).
- Tecnología: **HTML, CSS y JavaScript nativo (ES Modules)**, sin frameworks ni procesos de compilación.
- Desbloqueo diario: zona horaria oficial **`America/Guayaquil`** (Ecuador).
- Registro central de sorpresas: `js/surprises.js`.

---

## Reglas permanentes obligatorias

1. **Las sorpresas anteriores son contenido aprobado y no deben modificarse sin autorización.**
   No edites, rediseñes ni reformatees sorpresas ya publicadas (`days/day-01/`, `days/day-02/`, `days/day-03/`, etc.) salvo indicación explícita del propietario.

2. **Las cartas deben conservarse literalmente.**
   Respeta cada palabra, signo de puntuación, salto de párrafo, expresión cariñosa, emoji o símbolo de texto (por ejemplo `<3`, `« »`, risas como `jjjj`) exactamente como los proporcione el usuario.

3. **Cada nueva sorpresa debe desarrollarse en su directorio correspondiente.**
   Crea `days/day-XX/` (`content.html`, y opcionalmente `style.css` y/o `script.js`) y regístrala en `SURPRISES` dentro de `js/surprises.js`. No crees archivos vacíos innecesarios.

4. **Los estilos y animaciones deben estar aislados.**
   Prefija todos los selectores CSS de un día con `.day-XX` o `dialog.modal--day-XX` y los `@keyframes` con `dayXX...`. Toda animación o temporizador JS debe registrar su función de limpieza para ejecutarse al cerrar el modal.

5. **Priorizar la experiencia móvil.**
   Diseña pensando primero en celulares (360 px – 430 px de ancho), evita desbordamientos horizontales (`scrollWidth <= clientWidth`), permite desplazamiento vertical en cartas largas y respeta `prefers-reduced-motion`.

6. **Mantener la identidad romántica y navideña.**
   Conserva la coherencia visual del calendario (paleta verde bosque, dorado cálido, vino navideño, tipografía serif/manuscrita legible, detalles cálidos) aunque cada día tenga su propia atmósfera.

7. **El calendario cuenta cronológicamente una historia de amor.**
   A partir del día 2, cada capítulo continúa la narrativa real proporcionada por el autor. Respeta el orden y la continuidad establecidos.

8. **No inventar recuerdos, fechas ni acontecimientos personales.**
   Nunca agregues anécdotas, lugares, fechas o detalles biográficos que el usuario no haya indicado expresamente.

9. **No realizar cambios ajenos a la tarea solicitada.**
   Mantén los cambios acotados al objetivo pedido. No alteres la pantalla de acceso, la persistencia de sesión ni la lógica de fechas cuando se solicite únicamente agregar una sorpresa.

10. **No publicar respuestas de seguridad en texto plano.**
    La pantalla de acceso valida respuestas mediante hashes SHA-256 con sal en `js/access.js`. Nunca escribas respuestas en texto plano en código, comentarios ni archivos del repositorio.

11. **No incluir datos privados innecesarios en logs, documentación o mensajes de commit.**
    Mantén los mensajes de commit, `README.md` y salidas de pruebas limpios de datos personales sensibles o respuestas de validación.

12. **Realizar pruebas antes de publicar.**
    Antes de integrar a `main` o hacer `git push`, verifica mediante un servidor HTTP local:
    - Cero errores de consola JavaScript y cero recursos 404.
    - Funcionamiento correcto de la pantalla de acceso, sesión y desbloqueo por fecha (`America/Guayaquil`).
    - Apertura y cierre repetido de la nueva sorpresa y de las anteriores sin conflictos de estilos.
    - Vista móvil sin desbordamiento horizontal y con desplazamiento vertical fluido.
    - Nunca usar `git push --force`.

---

## Convenciones técnicas rápidas

- **Rutas relativas:** usa siempre `./` (compatibles con el subdirectorio `/nuestra-navidad-2026/` en GitHub Pages).
- **Multimedia:** guarda recursos propios en `assets/images/`, `assets/audio/`, `assets/icons/` o `assets/fonts/`. No incluyas botones de música si no existe una canción configurada.
- **Pruebas de fechas futuras en local:** utiliza `http://localhost:8000/?previewDate=AAAA-MM-DD` (activo únicamente en `localhost`/`127.0.0.1`). Nunca dejes fechas fijas en el código.
- **Flujo Git:** trabaja en ramas `feature/day-XX` (o `refactor/...`) y realiza merge a `main` solo cuando las pruebas hayan pasado (y con autorización cuando corresponda).
