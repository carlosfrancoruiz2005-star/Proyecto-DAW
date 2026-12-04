/* Autor: Marcelo Andrés Tacuri Tumbaco */
document.addEventListener("DOMContentLoaded", function () {
  const parametros = new URLSearchParams(window.location.search);
  const idTorneo = parametros.get("id");
  const torneos = obtenerTorneos();
  const torneo = torneos.find(function (t) { return String(t.id) === idTorneo; });

  const mensajeError = document.getElementById("mensaje-error");
  const contenidoTorneo = document.getElementById("contenido-torneo");
  const botonesPestana = document.querySelectorAll(".pestana-btn");
  const contenidoPestana = document.getElementById("contenido-pestana");

  const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  function fechaLarga(iso) {
    const p = iso.split("-");
    return Number(p[2]) + " de " + MESES[Number(p[1]) - 1] + " de " + p[0];
  }


  function diasRestantes(iso) {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const fecha = new Date(iso + "T00:00:00");
    return Math.round((fecha - hoy) / 86400000);
  }

  function estadoTorneo(iso) {
    const dias = diasRestantes(iso);
    if (dias > 0) { return "Faltan " + dias + (dias === 1 ? " día" : " días"); }
    if (dias === 0) { return "Comienza hoy"; }
    return "Ya inició";
  }

  function crearParrafo(texto) {
    const p = document.createElement("p");
    p.textContent = texto;
    return p;
  }
  function crearTitulo(texto) {
    const h3 = document.createElement("h3");
    h3.textContent = texto;
    return h3;
  }

  function mostrarTorneo() {
    document.title = torneo.nombre + " | Deportes UG";
    document.getElementById("etiqueta-deporte").textContent = torneo.deporte;
    document.getElementById("etiqueta-estado").textContent = estadoTorneo(torneo.fecha);
    document.getElementById("titulo-torneo").textContent = torneo.nombre;
    document.getElementById("dato-fecha").textContent = fechaLarga(torneo.fecha);
    document.getElementById("dato-lugar").textContent = torneo.lugar;
    document.getElementById("dato-cupos").textContent = torneo.cupos + (torneo.cupos === 1 ? " cupo" : " cupos");
    document.getElementById("info-deporte").textContent = torneo.deporte;
    document.getElementById("info-categoria").textContent = torneo.categoria;
    document.getElementById("info-total-requisitos").textContent = torneo.requisitos.length;

    const lista = document.getElementById("otros-torneos");
    const otros = torneos.filter(function (t) { return t.deporte === torneo.deporte && t.id !== torneo.id; });
    if (otros.length === 0) {
      const li = document.createElement("li");
      li.textContent = "No hay otros torneos de este deporte.";
      lista.appendChild(li);
    }
    otros.forEach(function (t) {
      const li = document.createElement("li");
      const enlace = document.createElement("a");
      enlace.href = "detalle-deportivo.html?id=" + t.id;
      enlace.textContent = t.nombre;
      li.appendChild(enlace);
      lista.appendChild(li);
    });
  }

  function mostrarPestana(nombre) {
    contenidoPestana.innerHTML = "";

    if (nombre === "descripcion") {
      contenidoPestana.appendChild(crearTitulo("Sobre el torneo"));
      contenidoPestana.appendChild(crearParrafo(torneo.descripcion));
      contenidoPestana.appendChild(crearParrafo("Categoría: " + torneo.categoria + "."));
    } else if (nombre === "requisitos") {
      contenidoPestana.appendChild(crearTitulo("Requisitos para participar"));
      contenidoPestana.appendChild(crearParrafo("Debes cumplir con lo siguiente:"));
      const ul = document.createElement("ul");
      torneo.requisitos.forEach(function (r) {
        const li = document.createElement("li");
        li.textContent = r;
        ul.appendChild(li);
      });
      contenidoPestana.appendChild(ul);
    } else if (nombre === "fechas") {
      contenidoPestana.appendChild(crearTitulo("Fechas y lugar"));
      contenidoPestana.appendChild(crearParrafo("Inicio: " + fechaLarga(torneo.fecha) + "."));
      contenidoPestana.appendChild(crearParrafo("Lugar: " + torneo.lugar + "."));
      contenidoPestana.appendChild(crearParrafo("Estado: " + estadoTorneo(torneo.fecha) + "."));
    }
  }

  function activarPestanas() {
    botonesPestana.forEach(function (boton) {
      boton.addEventListener("click", function () {
        botonesPestana.forEach(function (otro) { otro.classList.remove("pestana-activa"); });
        boton.classList.add("pestana-activa");
        mostrarPestana(boton.id);
      });
    });
  }

  function mostrarError() {
    mensajeError.classList.remove("oculta");
    contenidoTorneo.classList.add("oculta");
    document.title = "Torneo no encontrado | Deportes UG";
  }

  if (torneo) {
    mostrarTorneo();
    mostrarPestana("descripcion");
    activarPestanas();
  } else {
    mostrarError();
  }
});
