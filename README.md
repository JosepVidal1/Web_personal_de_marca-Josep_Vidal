# Web personal de marca · Josep Vidal Durà

Web personal hecha con **HTML, CSS y JavaScript sin frameworks** para el módulo de 1º de DAM (IES Simarro).

🔗 **Web publicada:** https://josepvidal1.github.io/Web_personal_de_marca-Josep_Vidal/

## Qué incluye

La web tiene **4 páginas** con el mismo menú, la misma cabecera y el mismo pie:

| Página | Archivo | Qué lleva | JavaScript |
|---|---|---|---|
| Inicio | `index.html` | Reel de 30 segundos, sobre mí, lo que he hecho, gustos e intereses | `reel.js` |
| Proyectos | `proyectos.html` | CLI `tareas` y dos casos de estudio anónimos | — |
| En directo | `directo.html` | Mi actividad en GitHub (API de GitHub) y el tiempo (Open-Meteo) | `api.js`, `tiempo.js` |
| Contacto | `contacto.html` | Formulario que envía el mensaje a mi correo con Formspree | `contacto.js` |

En todas: modo oscuro que se recuerda con `localStorage` (`script.js`) y el menú marca la página actual.

## Cómo verla en local

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/JosepVidal1/Web_personal_de_marca-Josep_Vidal.git
   ```
2. Abrir la carpeta en VS Code.
3. Clic derecho en `index.html` → **Open with Live Server**.

No hace falta instalar nada ni configurar claves.

## Estructura

```
├── index.html          Inicio
├── proyectos.html      Proyectos
├── directo.html        En directo (GitHub y tiempo)
├── contacto.html       Contacto
├── style.css           Estilos (variables CSS, modo oscuro, responsive)
├── script.js           Modo oscuro y detalles de interfaz
├── api.js              Widget de GitHub
├── tiempo.js           Widget del tiempo
├── contacto.js         Validación y envío del formulario
├── reel.js             Control del vídeo de presentación
├── Fotos/              Imágenes (WebP)
├── Fuentes/            Fuente Inter (woff2) y su licencia
├── Videos/             Reel en MP4 y su póster
├── favicon.svg         Icono de la pestaña
├── og-image.jpg        Tarjeta al compartir el enlace
└── notas.txt           Diario técnico del proyecto
```

## Decisiones técnicas

### 1. Formulario con Formspree en vez de `mailto:`

- **Problema:** un enlace `mailto:` depende de que el visitante tenga un programa de correo configurado. En muchos ordenadores no hace nada.
- **Opciones:** `mailto:`, un servidor propio, o un servicio externo (Formspree).
- **Elegí Formspree** porque funciona en cualquier navegador, no necesito servidor (GitHub Pages solo sirve archivos estáticos) y no expongo mi correo en el código.
- **Contrapartida:** el plan gratuito tiene un límite de envíos al mes, que para una web personal es suficiente.

### 2. Solo APIs públicas sin clave

- **Problema:** todo el código de una web estática es visible. Una clave de API escrita en JavaScript la puede copiar cualquiera.
- **Elegí APIs que no necesitan clave:** la API pública de GitHub y Open-Meteo.
- **Contrapartida:** la API de GitHub sin clave permite unas 60 peticiones por hora por visitante. Si falla, el widget muestra un mensaje en vez de romper la página.

### 3. Fuente Inter guardada en la propia web

- **Problema:** el CSS pedía la fuente `Inter`, pero no se cargaba en ningún sitio, así que cada navegador usaba otra distinta.
- **Opciones:** enlazarla desde Google Fonts o guardar el archivo en el repositorio.
- **Elegí guardarla en `Fuentes/`** (un solo archivo `woff2` variable de 48 KB, con `preload` y `font-display: swap`): no depende de un servidor externo, no envía datos de los visitantes a terceros y carga más rápido.
- **Licencia:** SIL Open Font License 1.1, incluida en `Fuentes/OFL.txt`.

### 4. Rendimiento y accesibilidad

- Foto en **WebP** (de 423 KB a 17 KB) con `loading="lazy"`, versión pequeña con `srcset` y tamaño indicado para que la página no "salte" al cargar.
- Póster del vídeo en WebP (de 131 KB a 73 KB).
- Gris del texto secundario oscurecido para cumplir el contraste mínimo **WCAG AA** (4,5:1).
- El reel va **sin sonido**, con botón de pausa, y no se reproduce solo si el sistema pide reducir movimiento (`prefers-reduced-motion`).
- Diseño **responsive** con puntos de corte en 760, 520 y 370 px.

### 5. Cuatro páginas en vez de una

- **Problema:** con todo en una sola página, el menú tenía 10 enlaces y la página era muy larga.
- **Opciones:** dejar una página con anclas (`#seccion`) o separarla en varias páginas HTML.
- **Elegí 4 páginas** agrupando el contenido por tema. El menú baja a 4 enlaces y usa `aria-current="page"` para que se vea (y los lectores de pantalla digan) en qué página estás.
- **Ventaja extra:** cada página carga solo el JavaScript que necesita. Por ejemplo, la portada ya no pide datos a la API de GitHub.
- **Contrapartida:** la cabecera y el pie se repiten en los 4 archivos. Sin un framework ni un servidor no se pueden compartir, así que si cambio el menú tengo que cambiarlo en las 4 páginas.

## Calidad medida con Lighthouse

Medido con Lighthouse 12.2.1 sobre la web en local, perfil móvil:

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|---|---|---|---|---|
| Inicio | 100 | 100 | 100 | 100 |
| Proyectos | 100 | 100 | 100 | 100 |
| En directo | 100 | 100 | 96 | 100 |
| Contacto | 100 | 100 | 100 | 100 |

"En directo" no saca 100 en buenas prácticas porque en el entorno de prueba no había acceso a la API del tiempo, y eso aparece como error de red en la consola. Al ser una prueba en local, en GitHub Pages los números pueden variar un poco.

## Flujo de trabajo

Cada cambio sigue este proceso: **issue → rama → commit → pull request → merge** en `main`. GitHub Pages publica automáticamente la rama `main`.

## Autor

**Josep Vidal Durà** · Estudiante de DAM · Albaida
[GitHub](https://github.com/JosepVidal1)
