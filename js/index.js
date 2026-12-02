// Carrusel simple: manipulación del DOM + eventos click
document.addEventListener("DOMContentLoaded", function () {
  const diapositivas = document.querySelectorAll("#carrusel-destacados .diapositiva");
  const contenedorPuntos = document.querySelector("#carrusel-destacados .indicadores");
  const botones = document.querySelectorAll(".controles-carrusel button");
  let indiceActual = 0;

  // Crear un punto por cada diapositiva
  diapositivas.forEach(function (_, i) {
    const punto = document.createElement("span");
    punto.addEventListener("click", function () { mostrar(i); });
    contenedorPuntos.appendChild(punto);
  });
  const puntos = contenedorPuntos.querySelectorAll("span");

  function mostrar(indice) {
    indiceActual = (indice + diapositivas.length) % diapositivas.length;
    diapositivas.forEach(function (d, i) {
      d.classList.toggle("activa", i === indiceActual);
    });
    puntos.forEach(function (p, i) {
      p.classList.toggle("activo", i === indiceActual);
    });
  }

  botones.forEach(function (boton) {
    boton.addEventListener("click", function () {
      const direccion = boton.getAttribute("data-direccion");
      mostrar(direccion === "siguiente" ? indiceActual + 1 : indiceActual - 1);
    });
  });

  mostrar(0);
});