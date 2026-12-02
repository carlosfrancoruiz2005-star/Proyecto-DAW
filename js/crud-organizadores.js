// CRUD de organizadores con localStorage
const CLAVE_STORAGE = "culturaug_organizadores";

const form = document.getElementById("form-organizador");
const cuerpoTabla = document.getElementById("cuerpo-tabla");
const buscador = document.getElementById("buscador");
const contador = document.getElementById("contador-registros");
const mensajeGlobal = document.getElementById("mensaje-global");
const campoId = document.getElementById("id-organizador");
const tituloForm = document.getElementById("titulo-formulario");
const btnGuardar = document.getElementById("btn-guardar");
const btnCancelar = document.getElementById("btn-cancelar");

/* ---------- Almacenamiento ---------- */
function obtenerOrganizadores() {
  const datos = localStorage.getItem(CLAVE_STORAGE);
  return datos ? JSON.parse(datos) : [];
}

function guardarOrganizadores(lista) {
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(lista));
}

/* ---------- Mensajes ---------- */
function mostrarMensaje(texto) {
  mensajeGlobal.textContent = texto;
  mensajeGlobal.style.display = "block";
  setTimeout(function () { mensajeGlobal.style.display = "none"; }, 3000);
}

function setError(campo, texto) {
  document.getElementById("error-" + campo).textContent = texto;
  const entrada = document.getElementById(campo);
  if (entrada) {
    entrada.classList.toggle("campo-invalido", texto !== "");
  }
}

function limpiarErrores() {
  ["nombre", "cedula", "correo", "facultad", "tipo", "areas", "fechaIngreso", "eventos"]
    .forEach(function (c) { setError(c, ""); });
}

/* ---------- Validaciones (solo JavaScript) ---------- */
function validarFormulario() {
  limpiarErrores();
  let valido = true;

  const nombre = document.getElementById("nombre").value.trim();
  const cedula = document.getElementById("cedula").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const facultad = document.getElementById("facultad").value;
  const tipo = document.querySelector('input[name="tipo"]:checked');
  const areas = document.querySelectorAll('input[name="areas"]:checked');
  const fecha = document.getElementById("fechaIngreso").value;
  const eventosTexto = document.getElementById("eventos").value.trim();

  // Nombre: no vacío, solo letras y espacios, mínimo 2 palabras
  if (nombre === "") {
    setError("nombre", "El nombre completo es obligatorio.");
    valido = false;
  } else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü ]+$/.test(nombre)) {
    setError("nombre", "El nombre solo puede contener letras y espacios.");
    valido = false;
  } else if (nombre.split(/\s+/).length < 2) {
    setError("nombre", "Ingresa al menos nombre y apellido.");
    valido = false;
  }

  // Cédula: 10 dígitos, provincia 01-24, sin duplicados
  if (cedula === "") {
    setError("cedula", "La cédula es obligatoria.");
    valido = false;
  } else if (!/^\d{10}$/.test(cedula)) {
    setError("cedula", "La cédula debe tener exactamente 10 dígitos numéricos.");
    valido = false;
  } else if (Number(cedula.substring(0, 2)) < 1 || Number(cedula.substring(0, 2)) > 24) {
    setError("cedula", "Los dos primeros dígitos deben estar entre 01 y 24.");
    valido = false;
  } else if (existeCedula(cedula, campoId.value)) {
    setError("cedula", "Ya existe un organizador con esa cédula.");
    valido = false;
  }

  // Correo: formato válido
  if (correo === "") {
    setError("correo", "El correo electrónico es obligatorio.");
    valido = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    setError("correo", "Ingresa un correo válido (ejemplo: nombre@correo.com).");
    valido = false;
  }

  // Facultad
  if (facultad === "") {
    setError("facultad", "Selecciona una facultad.");
    valido = false;
  }

  // Tipo (radio)
  if (!tipo) {
    setError("tipo", "Selecciona el tipo de organizador.");
    valido = false;
  }

  // Áreas (checkbox): al menos una
  if (areas.length === 0) {
    setError("areas", "Selecciona al menos un área.");
    valido = false;
  }

  // Fecha: obligatoria y no futura
  if (fecha === "") {
    setError("fechaIngreso", "La fecha de ingreso es obligatoria.");
    valido = false;
  } else if (new Date(fecha) > new Date()) {
    setError("fechaIngreso", "La fecha no puede ser futura.");
    valido = false;
  }

  // Eventos: número entero entre 0 y 100
  if (eventosTexto === "") {
    setError("eventos", "Ingresa la cantidad de eventos organizados.");
    valido = false;
  } else if (!/^\d+$/.test(eventosTexto)) {
    setError("eventos", "Debe ser un número entero positivo.");
    valido = false;
  } else if (Number(eventosTexto) > 100) {
    setError("eventos", "El valor debe estar entre 0 y 100.");
    valido = false;
  }

  return valido;
}

function existeCedula(cedula, idActual) {
  return obtenerOrganizadores().some(function (o) {
    return o.cedula === cedula && o.id !== idActual;
  });
}

/* ---------- Leer (mostrar en tabla) ---------- */
function mostrarTabla() {
  const filtro = buscador.value.trim().toLowerCase();
  const lista = obtenerOrganizadores().filter(function (o) {
    return (o.nombre + " " + o.facultad + " " + o.tipo).toLowerCase().indexOf(filtro) !== -1;
  });

  cuerpoTabla.innerHTML = "";

  if (lista.length === 0) {
    cuerpoTabla.innerHTML = '<tr id="fila-vacia"><td colspan="8">No hay organizadores para mostrar.</td></tr>';
  }

  lista.forEach(function (o) {
    const fila = document.createElement("tr");
    const etiquetas = o.areas.map(function (a) {
      return '<span class="etiqueta-area">' + a + "</span>";
    }).join("");

    fila.innerHTML =
      "<td>" + escapar(o.nombre) + "</td>" +
      "<td>" + o.cedula + "</td>" +
      "<td>" + escapar(o.facultad) + "</td>" +
      "<td>" + o.tipo + "</td>" +
      "<td>" + etiquetas + "</td>" +
      "<td>" + o.fechaIngreso + "</td>" +
      "<td>" + o.eventos + "</td>" +
      "<td>" +
        '<button type="button" class="boton-secundario" data-accion="editar" data-id="' + o.id + '">Editar</button>' +
        '<button type="button" class="boton-peligro" data-accion="eliminar" data-id="' + o.id + '">Eliminar</button>' +
      "</td>";
    cuerpoTabla.appendChild(fila);
  });

  const total = obtenerOrganizadores().length;
  contador.textContent = total + (total === 1 ? " registro" : " registros");
}

// Evita inyectar HTML al mostrar texto escrito por el usuario
function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

/* ---------- Crear / Actualizar ---------- */
form.addEventListener("submit", function (evento) {
  evento.preventDefault();
  if (!validarFormulario()) {
    return;
  }

  const lista = obtenerOrganizadores();
  const datos = {
    id: campoId.value || String(Date.now()),
    nombre: document.getElementById("nombre").value.trim(),
    cedula: document.getElementById("cedula").value.trim(),
    correo: document.getElementById("correo").value.trim(),
    facultad: document.getElementById("facultad").value,
    tipo: document.querySelector('input[name="tipo"]:checked').value,
    areas: Array.from(document.querySelectorAll('input[name="areas"]:checked')).map(function (c) { return c.value; }),
    fechaIngreso: document.getElementById("fechaIngreso").value,
    eventos: Number(document.getElementById("eventos").value)
  };

  if (campoId.value) {
    const indice = lista.findIndex(function (o) { return o.id === campoId.value; });
    lista[indice] = datos;
    mostrarMensaje("Organizador actualizado correctamente.");
  } else {
    lista.push(datos);
    mostrarMensaje("Organizador registrado correctamente.");
  }

  guardarOrganizadores(lista);
  reiniciarFormulario();
  mostrarTabla();
});

/* ---------- Editar / Eliminar (delegación de eventos) ---------- */
cuerpoTabla.addEventListener("click", function (evento) {
  const boton = evento.target.closest("button[data-accion]");
  if (!boton) { return; }

  const id = boton.getAttribute("data-id");
  if (boton.getAttribute("data-accion") === "editar") {
    cargarParaEditar(id);
  } else {
    eliminar(id);
  }
});

function cargarParaEditar(id) {
  const o = obtenerOrganizadores().find(function (x) { return x.id === id; });
  if (!o) { return; }

  limpiarErrores();
  campoId.value = o.id;
  document.getElementById("nombre").value = o.nombre;
  document.getElementById("cedula").value = o.cedula;
  document.getElementById("correo").value = o.correo;
  document.getElementById("facultad").value = o.facultad;
  document.getElementById("fechaIngreso").value = o.fechaIngreso;
  document.getElementById("eventos").value = o.eventos;

  document.querySelectorAll('input[name="tipo"]').forEach(function (r) { r.checked = (r.value === o.tipo); });
  document.querySelectorAll('input[name="areas"]').forEach(function (c) { c.checked = o.areas.indexOf(c.value) !== -1; });

  tituloForm.textContent = "Editar organizador";
  btnGuardar.textContent = "Actualizar organizador";
  btnCancelar.textContent = "Cancelar edición";
  form.scrollIntoView({ behavior: "smooth" });
}

function eliminar(id) {
  if (!confirm("¿Seguro que deseas eliminar este organizador?")) { return; }

  const lista = obtenerOrganizadores().filter(function (o) { return o.id !== id; });
  guardarOrganizadores(lista);
  if (campoId.value === id) { reiniciarFormulario(); }
  mostrarTabla();
  mostrarMensaje("Organizador eliminado.");
}

/* ---------- Utilidades ---------- */
function reiniciarFormulario() {
  form.reset();
  campoId.value = "";
  limpiarErrores();
  tituloForm.textContent = "Nuevo organizador";
  btnGuardar.textContent = "Guardar organizador";
  btnCancelar.textContent = "Limpiar";
}

btnCancelar.addEventListener("click", reiniciarFormulario);
buscador.addEventListener("input", mostrarTabla);

// Carga inicial
mostrarTabla();