/* crud-valoraciones.js - CRUD de valoraciones de actividades con localStorage
   Validaciones 100 % con JavaScript (sin atributos de validación HTML)
   Autor: Nelson Steven Franco Murillo */
document.addEventListener("DOMContentLoaded", function () {
  const CLAVE = "culturaug_valoraciones";
  const formulario = document.getElementById("formulario-valoracion");
  const cuerpoTabla = document.getElementById("cuerpo-tabla");
  const mensajeGeneral = document.getElementById("mensaje-general");
  const botonGuardar = document.getElementById("boton-guardar");
  const botonCancelar = document.getElementById("boton-cancelar");
  const tituloFormulario = document.getElementById("titulo-formulario");
  const resumen = document.getElementById("resumen-registros");
  let idEnEdicion = null;

  /* ---------- Almacenamiento ---------- */
  function datosIniciales() {
    return [
      { id: 1, nombre: "Andrea Mora", correo: "andrea.mora@correo.com", actividad: "Taller de pintura", fecha: "2026-10-14", calificacion: 5, recomienda: true, comentario: "Muy buen taller, la instructora explicó cada técnica con paciencia." },
      { id: 2, nombre: "Luis Cedeño", correo: "luis.cedeno@correo.com", actividad: "Torneo de fútbol", fecha: "2026-10-20", calificacion: 4, recomienda: true, comentario: "Buena organización, solo faltó más agua para los equipos." },
      { id: 3, nombre: "Carla Vera", correo: "carla.vera@correo.com", actividad: "Clase de yoga", fecha: "2026-11-03", calificacion: 3, recomienda: false, comentario: "La clase estuvo bien, pero el salón era pequeño para tantas personas." }
    ];
  }
  function leer() {
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado === null) {
        const iniciales = datosIniciales();
        localStorage.setItem(CLAVE, JSON.stringify(iniciales));
        return iniciales;
      }
      return JSON.parse(guardado);
    } catch (error) {
      return [];
    }
  }
  function guardar(lista) {
    try { localStorage.setItem(CLAVE, JSON.stringify(lista)); } catch (error) { /* sin almacenamiento */ }
  }

  /* ---------- Utilidades de interfaz ---------- */
  function estrellas(n) { return "★".repeat(n) + "☆".repeat(5 - n); }
  function avisar(texto, tipo) {
    mensajeGeneral.className = "mensaje " + (tipo === "error" ? "mensaje-error" : "mensaje-exito");
    mensajeGeneral.textContent = texto;
    mensajeGeneral.style.display = "block";
  }
  function fijarError(nombre, texto) {
    const caja = document.getElementById("error-" + nombre);
    caja.textContent = texto;
    const contenedor = caja.closest(".campo");
    if (contenedor) { contenedor.classList.toggle("campo-invalido", texto !== ""); }
  }
  function valorRadio() {
    const marcado = formulario.querySelector('input[name="calificacion"]:checked');
    return marcado ? Number(marcado.value) : 0;
  }
  function formatearFecha(iso) {
    const partes = iso.split("-");
    return partes[2] + "/" + partes[1] + "/" + partes[0];
  }

  /* ---------- Validaciones ---------- */
  function validar(datos) {
    const errores = {};
    if (datos.nombre === "") { errores.nombre = "Escribe el nombre del estudiante."; }
    else if (datos.nombre.length < 3 || datos.nombre.length > 60) { errores.nombre = "El nombre debe tener entre 3 y 60 caracteres."; }
    else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü ]+$/.test(datos.nombre)) { errores.nombre = "El nombre solo puede tener letras y espacios."; }

    if (datos.correo === "") { errores.correo = "Escribe el correo electrónico."; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(datos.correo)) { errores.correo = "El correo no tiene un formato válido (ejemplo: nombre@correo.com)."; }

    if (datos.actividad === "") { errores.actividad = "Selecciona la actividad que valoras."; }

    if (datos.fecha === "") { errores.fecha = "Selecciona la fecha de la actividad."; }
    else {
      const fecha = new Date(datos.fecha + "T00:00:00");
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);
      if (isNaN(fecha.getTime())) { errores.fecha = "La fecha no es válida."; }
      else if (fecha > hoy) { errores.fecha = "La fecha no puede ser posterior a hoy."; }
      else if (fecha.getFullYear() < 2020) { errores.fecha = "La fecha debe ser del año 2020 en adelante."; }
    }

    if (datos.calificacion === 0) { errores.calificacion = "Elige una calificación de 1 a 5 estrellas."; }

    if (datos.comentario === "") { errores.comentario = "Escribe un comentario."; }
    else if (datos.comentario.length < 10) { errores.comentario = "El comentario debe tener al menos 10 caracteres."; }
    else if (datos.comentario.length > 200) { errores.comentario = "El comentario no puede superar los 200 caracteres."; }

    if (!errores.correo && !errores.actividad) {
      const repetida = leer().some(function (r) {
        return r.id !== idEnEdicion && r.correo.toLowerCase() === datos.correo.toLowerCase() && r.actividad === datos.actividad;
      });
      if (repetida) { errores.correo = "Este correo ya valoró esa actividad. Edita la valoración existente."; }
    }
    return errores;
  }

  function leerFormulario() {
    return {
      nombre: document.getElementById("nombre").value.trim(),
      correo: document.getElementById("correo").value.trim(),
      actividad: document.getElementById("actividad").value,
      fecha: document.getElementById("fecha").value,
      calificacion: valorRadio(),
      recomienda: document.getElementById("recomienda").checked,
      comentario: document.getElementById("comentario").value.trim()
    };
  }

  /* ---------- Lectura / dibujo de la tabla (READ) ---------- */
  function celda(texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    return td;
  }
  function dibujarTabla() {
    const lista = leer();
    cuerpoTabla.innerHTML = "";
    if (lista.length === 0) {
      const fila = document.createElement("tr");
      const td = celda("Todavía no hay valoraciones registradas.");
      td.colSpan = 8;
      fila.appendChild(td);
      cuerpoTabla.appendChild(fila);
    }
    lista.forEach(function (r) {
      const fila = document.createElement("tr");
      fila.appendChild(celda(r.nombre));
      fila.appendChild(celda(r.correo));
      fila.appendChild(celda(r.actividad));
      fila.appendChild(celda(formatearFecha(r.fecha)));
      const tdEstrellas = celda(estrellas(r.calificacion));
      tdEstrellas.setAttribute("title", r.calificacion + " de 5");
      tdEstrellas.className = "celda-estrellas";
      fila.appendChild(tdEstrellas);
      fila.appendChild(celda(r.recomienda ? "Sí" : "No"));
      fila.appendChild(celda(r.comentario));

      const tdAcciones = document.createElement("td");
      tdAcciones.className = "celda-acciones";
      const editar = document.createElement("button");
      editar.type = "button";
      editar.className = "boton-secundario boton-chico";
      editar.textContent = "Editar";
      editar.addEventListener("click", function () { cargarEnFormulario(r.id); });
      const eliminar = document.createElement("button");
      eliminar.type = "button";
      eliminar.className = "boton-peligro boton-chico";
      eliminar.textContent = "Eliminar";
      eliminar.addEventListener("click", function () { eliminarRegistro(r.id); });
      tdAcciones.appendChild(editar);
      tdAcciones.appendChild(eliminar);
      fila.appendChild(tdAcciones);
      cuerpoTabla.appendChild(fila);
    });

    const total = lista.length;
    const promedio = total === 0 ? 0 : lista.reduce(function (s, r) { return s + r.calificacion; }, 0) / total;
    resumen.textContent = total + (total === 1 ? " valoración registrada" : " valoraciones registradas") +
      (total > 0 ? " · Promedio: " + promedio.toFixed(1).replace(".", ",") + " de 5" : "");
  }

  /* ---------- Edición y cancelación ---------- */
  function limpiarErrores() {
    ["nombre", "correo", "actividad", "fecha", "calificacion", "comentario"].forEach(function (n) { fijarError(n, ""); });
  }
  function reiniciarFormulario() {
    formulario.reset();
    idEnEdicion = null;
    limpiarErrores();
    botonGuardar.textContent = "Guardar valoración";
    botonCancelar.style.display = "none";
    tituloFormulario.textContent = "Nueva valoración";
  }
  function cargarEnFormulario(id) {
    const registro = leer().find(function (r) { return r.id === id; });
    if (!registro) { return; }
    idEnEdicion = id;
    limpiarErrores();
    document.getElementById("nombre").value = registro.nombre;
    document.getElementById("correo").value = registro.correo;
    document.getElementById("actividad").value = registro.actividad;
    document.getElementById("fecha").value = registro.fecha;
    formulario.querySelectorAll('input[name="calificacion"]').forEach(function (radio) {
      radio.checked = Number(radio.value) === registro.calificacion;
    });
    document.getElementById("recomienda").checked = registro.recomienda;
    document.getElementById("comentario").value = registro.comentario;
    botonGuardar.textContent = "Actualizar valoración";
    botonCancelar.style.display = "inline-block";
    tituloFormulario.textContent = "Editando valoración";
    formulario.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- Crear / Actualizar ---------- */
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const datos = leerFormulario();
    const errores = validar(datos);
    limpiarErrores();
    const nombresCampos = Object.keys(errores);
    nombresCampos.forEach(function (n) { fijarError(n, errores[n]); });
    if (nombresCampos.length > 0) {
      avisar("Hay " + nombresCampos.length + (nombresCampos.length === 1 ? " campo con error." : " campos con errores.") + " Corrígelos e inténtalo de nuevo.", "error");
      return;
    }
    const lista = leer();
    if (idEnEdicion === null) {
      datos.id = Date.now();
      lista.push(datos);
      avisar("Valoración registrada correctamente.", "exito");
    } else {
      const posicion = lista.findIndex(function (r) { return r.id === idEnEdicion; });
      datos.id = idEnEdicion;
      lista[posicion] = datos;
      avisar("Valoración actualizada correctamente.", "exito");
    }
    guardar(lista);
    reiniciarFormulario();
    dibujarTabla();
  });

  botonCancelar.addEventListener("click", function () {
    reiniciarFormulario();
    avisar("Edición cancelada.", "exito");
  });

  /* ---------- Eliminar ---------- */
  function eliminarRegistro(id) {
    if (!window.confirm("¿Seguro que quieres eliminar esta valoración?")) { return; }
    const lista = leer().filter(function (r) { return r.id !== id; });
    guardar(lista);
    if (idEnEdicion === id) { reiniciarFormulario(); }
    dibujarTabla();
    avisar("Valoración eliminada.", "exito");
  }

  dibujarTabla();
});
