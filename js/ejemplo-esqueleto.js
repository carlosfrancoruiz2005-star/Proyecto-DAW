/* ejemplo-esqueleto.js - Ejemplo de mostrar/ocultar con DOM y eventos.
   Cada integrante crea su propio archivo .js (uno por página) y reemplaza este. */
document.addEventListener("DOMContentLoaded", function () {
  const boton = document.getElementById("boton-detalle");
  const detalle = document.getElementById("detalle-extra");

  boton.addEventListener("click", function () {
    const abierto = detalle.getAttribute("data-estado") === "abierto";
    detalle.setAttribute("data-estado", abierto ? "cerrado" : "abierto");
    boton.textContent = abierto ? "Mostrar más información" : "Ocultar información";
    boton.setAttribute("aria-expanded", abierto ? "false" : "true");
  });
});
