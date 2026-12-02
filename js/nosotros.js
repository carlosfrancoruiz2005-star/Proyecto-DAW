// Acordeón: mostrar/ocultar contenido con eventos click
document.addEventListener("DOMContentLoaded", function () {
  const cabeceras = document.querySelectorAll("#acordeon-nosotros .cabecera-acordeon");

  cabeceras.forEach(function (cabecera) {
    cabecera.addEventListener("click", function () {
      const item = cabecera.parentElement;
      const estabaAbierto = item.classList.contains("abierto");

      // Cierra todos y abre solo el seleccionado
      document.querySelectorAll("#acordeon-nosotros .item-acordeon").forEach(function (el) {
        el.classList.remove("abierto");
      });
      if (!estabaAbierto) {
        item.classList.add("abierto");
      }
    });
  });
});