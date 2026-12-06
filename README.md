# Web personal de marca · Josep Vidal Durà

Web personal hecha con **HTML, CSS y JavaScript sin frameworks** para el módulo de 1º de DAM (IES Simarro).

🔗 **Web publicada:** https://josepvidal1.github.io/Web_personal_de_marca-Josep_Vidal/

## Qué incluye

| Sección | Qué hace | Archivo |
|---|---|---|
| En 30 segundos | Reel en vídeo propio (sin sonido, solo se reproduce cuando se ve) | `reel.js` |
| Sobre mí | Presentación y foto | `index.html` |
| GitHub | Mis repos y seguidores reales, leídos de la API de GitHub | `api.js` |
| El tiempo | Tiempo actual de una ciudad con Open-Meteo | `tiempo.js` |
| Contacto | Formulario que envía el mensaje a mi correo con Formspree | `contacto.js` |
| Modo oscuro | Botón que cambia el tema y lo recuerda con `localStorage` | `script.js` |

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
├── index.html          Página principal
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

## Calidad medida con Lighthouse

Medido con Lighthouse 12.2.1 sobre la web en local, perfil móvil:

| Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|---|---|---|---|
| 97 | 100 | 96 | 100 |

En escritorio, el rendimiento llega a 100. "Buenas prácticas" no sale a 100 porque en el entorno de prueba no había acceso a la API del tiempo, y eso aparece como error de red en la consola.

## Flujo de trabajo

Cada cambio sigue este proceso: **issue → rama → commit → pull request → merge** en `main`. GitHub Pages publica automáticamente la rama `main`.

## Autor

**Josep Vidal Durà** · Estudiante de DAM · Albaida
[GitHub](https://github.com/JosepVidal1)
