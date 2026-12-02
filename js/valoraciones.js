/* valoraciones.js - Filtro de opiniones por calificación (DOM + eventos)
   Autor: Nelson Steven Franco Murillo */
document.addEventListener("DOMContentLoaded", function () {
  const botones = document.querySelectorAll(".filtro-boton");
  const opiniones = document.querySelectorAll(".opinion");
  const contador = document.getElementById("contador-opiniones");
  const mensajeVacio = document.getElementById("mensaje-vacio");

  function coincide(opinion, filtro) {
    const calificacion = Number(opinion.getAttribute("data-calificacion"));
    if (filtro === "todas") { return true; }
    if (filtro === "menos") { return calificacion <= 3; }
    return calificacion === Number(filtro);
  }

  function aplicarFiltro(filtro) {
    let visibles = 0;
    opiniones.forEach(function (opinion) {
      const mostrar = coincide(opinion, filtro);
      opinion.style.display = mostrar ? "block" : "none";
      if (mostrar) { visibles++; }
    });
    contador.textContent = "Mostrando " + visibles + " de " + opiniones.length + " opiniones";
    mensajeVacio.style.display = visibles === 0 ? "block" : "none";
  }

  botones.forEach(function (boton) {
    boton.addEventListener("click", function () {
      botones.forEach(function (otro) {
        otro.classList.remove("activo");
        otro.setAttribute("aria-pressed", "false");
      });
      boton.classList.add("activo");
      boton.setAttribute("aria-pressed", "true");
      aplicarFiltro(boton.getAttribute("data-filtro"));
    });
  });

  aplicarFiltro("todas");
});
