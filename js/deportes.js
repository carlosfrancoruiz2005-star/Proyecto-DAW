/* Autor: Marcelo Andrés Tacuri Tumbaco */
document.addEventListener("DOMContentLoaded", function () {

  const contenedorFiltros = document.getElementById("filtros-deporte");
  const rejilla = document.getElementById("rejilla-torneos");
  const buscador = document.getElementById("buscar-torneo");
  const contador = document.getElementById("contador-torneos");
  const mensajeVacio = document.getElementById("mensaje-vacio");

  const torneos = obtenerTorneos();
  let deporteActivo = "todos";

  function crearBotonesFiltro() {
    const deportes = [];
    torneos.forEach(function (t) {
      if (deportes.indexOf(t.deporte) === -1) { deportes.push(t.deporte); }
    });
    deportes.forEach(function (deporte) {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "boton-secundario filtro-boton";
      boton.setAttribute("data-filtro", deporte);
      boton.setAttribute("aria-pressed", "false");
      boton.textContent = deporte;
      contenedorFiltros.appendChild(boton);
    });
  }


  function crearTarjeta(t) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta tarjeta-torneo";
    tarjeta.setAttribute("data-deporte", t.deporte);

    const franja = document.createElement("div");
    franja.className = "franja-deporte";
    const nombreDeporte = document.createElement("span");
    nombreDeporte.textContent = t.deporte;
    franja.appendChild(nombreDeporte);

    const cuerpo = document.createElement("div");
    cuerpo.className = "cuerpo-torneo";
    const titulo = document.createElement("h3");
    titulo.textContent = t.nombre;
    const lista = document.createElement("ul");
    lista.className = "datos-torneo";
    [
      "Fecha: " + formatearFechaTorneo(t.fecha),
      "Lugar: " + t.lugar,
      "Categoría: " + t.categoria,
      "Cupos: " + t.cupos
    ].forEach(function (texto) {
      const li = document.createElement("li");
      li.textContent = texto;
      lista.appendChild(li);
    });
    const enlace = document.createElement("a");
    enlace.className = "boton-secundario";
    enlace.href = "detalle-deportivo.html?id=" + t.id;
    enlace.textContent = "Ver detalle";

    cuerpo.appendChild(titulo);
    cuerpo.appendChild(lista);
    cuerpo.appendChild(enlace);
    tarjeta.appendChild(franja);
    tarjeta.appendChild(cuerpo);
    return tarjeta;
  }


  function dibujar() {
    const texto = buscador.value.trim().toLowerCase();
    const visibles = torneos.filter(function (t) {
      const coincideDeporte = deporteActivo === "todos" || t.deporte === deporteActivo;
      const coincideTexto = texto === "" || t.nombre.toLowerCase().indexOf(texto) !== -1;
      return coincideDeporte && coincideTexto;
    });

    rejilla.innerHTML = "";
    visibles.forEach(function (t) { rejilla.appendChild(crearTarjeta(t)); });

    contador.textContent = "Mostrando " + visibles.length + " de " + torneos.length + " torneos";
    mensajeVacio.style.display = visibles.length === 0 ? "block" : "none";
  }


  contenedorFiltros.addEventListener("click", function (evento) {
    const boton = evento.target.closest(".filtro-boton");
    if (!boton) { return; }
    contenedorFiltros.querySelectorAll(".filtro-boton").forEach(function (otro) {
      otro.classList.remove("activo");
      otro.setAttribute("aria-pressed", "false");
    });
    boton.classList.add("activo");
    boton.setAttribute("aria-pressed", "true");
    deporteActivo = boton.getAttribute("data-filtro");
    dibujar();
  });

  buscador.addEventListener("input", dibujar);

  crearBotonesFiltro();
  dibujar();
});
