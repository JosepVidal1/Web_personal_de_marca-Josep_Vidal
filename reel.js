/* ========================================
   REEL DE PRESENTACIÓN (vídeo sin sonido)
   ======================================== */

// Esperamos a que todo el HTML esté cargado
document.addEventListener("DOMContentLoaded", function () {
  const video = document.getElementById("reel-video");
  const boton = document.getElementById("reel-control");

  // Si la página no tiene el reel, no hacemos nada
  if (!video || !boton) {
    return;
  }

  // ¿La persona ha pedido en su sistema reducir el movimiento?
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Recordamos si la persona lo ha pausado a mano, para no volver a ponerlo solo
  let pausadoAMano = reducirMovimiento;

  // Cambia el texto del botón según si el vídeo está en marcha o parado
  function actualizarBoton() {
    const enMarcha = !video.paused;
    boton.textContent = enMarcha ? "❚❚ Pausar" : "▶ Reproducir";
    boton.setAttribute("aria-label", enMarcha ? "Pausar el vídeo" : "Reproducir el vídeo");
  }

  // Reproduce sin romper nada si el navegador no lo permite
  function reproducir() {
    video.play().catch(function () {
      actualizarBoton();
    });
  }

  // Botón: reproducir o pausar
  boton.addEventListener("click", function () {
    if (video.paused) {
      pausadoAMano = false;
      reproducir();
    } else {
      pausadoAMano = true;
      video.pause();
    }
  });

  video.addEventListener("play", actualizarBoton);
  video.addEventListener("pause", actualizarBoton);

  // Solo se reproduce cuando el vídeo se ve en pantalla (ahorra batería y datos)
  if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting && !pausadoAMano) {
            reproducir();
          } else if (!entrada.isIntersecting) {
            video.pause();
          }
        });
      },
      { threshold: 0.5 }
    );
    observador.observe(video);
  }

  actualizarBoton();
});
