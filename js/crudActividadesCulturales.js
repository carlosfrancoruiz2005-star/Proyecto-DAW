//Autor: Nick Adrian Zambrano Arteaga

// Clave única en localStorage para almacenar las actividades culturales
const CLAVE_STORAGE = "culturaug_actividades";
//Expresión regular que comprueba si un texto contiene al menos una letra
const patronTieneLetra = /[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]/;
// Datos iniciales que se cargan la primera vez
const actividadesIniciales = [
  {
    id: "cine-itinerante",
    titulo: "Cine itinerante",
    categoria: "Cine",
    fecha: "2026-07-09",
    cupos: 60,
    lugar: "Sala de Estudio, detrás del edificio de Rectorado",
    organizador: "Decanato de Vinculación con la Sociedad y Bienestar Universitario",
    modalidad: "Presencial",
    dirigidoA: ["Estudiantes"],
    descripcion: "Función de cine dentro del ciclo Jueves Culturales de la Universidad de Guayaquil.",
  },
];

// Carga las actividades desde localStorage
function cargarActividades() {
  const textoGuardado = localStorage.getItem(CLAVE_STORAGE);

  if (textoGuardado === null) {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(actividadesIniciales));
    return actividadesIniciales;
  }

  let datosParseados;
  try {
    datosParseados = JSON.parse(textoGuardado);
  } catch {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(actividadesIniciales));
    return actividadesIniciales;
  }

  if (!Array.isArray(datosParseados)) {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(actividadesIniciales));
    return actividadesIniciales;
  }

  return datosParseados;
}

let actividades = cargarActividades();

// Referencias a los elementos del DOM (controles, formulario y tabla)
const btnNuevaActividad = document.getElementById("btnNuevaActividad");
const panelFormulario = document.getElementById("panelFormulario");
const tituloFormulario = document.getElementById("tituloFormulario");
const formActividad = document.getElementById("formActividad");
const btnCancelar = document.getElementById("btnCancelar");

const buscarActividad = document.getElementById("buscarActividad");
const filtroCategoria = document.getElementById("filtroCategoria");
const contadorRegistros = document.getElementById("contadorRegistros");
const cuerpoTabla = document.getElementById("cuerpoTabla");

// Inputs del formulario
const inputId = document.getElementById("actividadId");
const inputTitulo = document.getElementById("titulo");
const selectCategoria = document.getElementById("categoria");
const inputFecha = document.getElementById("fecha");
const inputCupos = document.getElementById("cupos");
const inputLugar = document.getElementById("lugar");
const inputOrganizador = document.getElementById("organizador");
const textareaDescripcion = document.getElementById("descripcion");

// Despliega el formulario en modo creación
function abrirFormularioNuevo() {
  limpiarFormulario();
  tituloFormulario.textContent = "Registrar nueva actividad";
  panelFormulario.classList.add("visible");
  inputTitulo.focus();
}

// Oculta el formulario
function cerrarFormulario() {
  panelFormulario.classList.remove("visible");
  limpiarFormulario();
}

// Restablece todos los campos del formulario a su estado vacío
function limpiarFormulario() {
  inputId.value = "";
  inputTitulo.value = "";
  selectCategoria.value = "";
  inputFecha.value = "";
  inputCupos.value = "";
  inputLugar.value = "";
  inputOrganizador.value = "";
  textareaDescripcion.value = "";

  document.querySelectorAll('input[name="modalidad"]').forEach((radio) => {
    radio.checked = false;
  });

  document.querySelectorAll('input[name="dirigido"]').forEach((check) => {
    check.checked = false;
  });

  limpiarErrores();
}

// Borra todos los textos de error
function limpiarErrores() {
  document.querySelectorAll(".error-texto").forEach((el) => {
    el.textContent = "";
  });
  document.querySelectorAll(".input-invalido").forEach((el) => {
    el.classList.remove("input-invalido");
  });
}

// Muestra u oculta el mensaje de error debajo de un campo específico
function mostrarErrorCampo(elementoInput, idError, mensaje) {
  const etiquetaError = document.getElementById(idError);
  etiquetaError.textContent = mensaje;

  if (elementoInput) {
    if (mensaje) {
      elementoInput.classList.add("input-invalido");
    } else {
      elementoInput.classList.remove("input-invalido");
    }
  }
}

// Valida que el título no esté vacío
function validarTitulo() {
  const titulo = inputTitulo.value.trim();
  if (titulo === "") {
    mostrarErrorCampo(inputTitulo, "errorTitulo", "El título es obligatorio.");
    return false;
  }
  if (titulo.length < 4) {
    mostrarErrorCampo(inputTitulo, "errorTitulo", "El título debe tener al menos 4 caracteres.");
    return false;
  }
  if (!/^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ\s.,:¿?¡!()\/&-]+$/.test(titulo)) {
    mostrarErrorCampo(
      inputTitulo,
      "errorTitulo",
      "El título contiene caracteres no permitidos. Solo se admiten letras, números, espacios y signos como .,:-¿?¡!()/&.",
    );
    return false;
  }
  if (!patronTieneLetra.test(titulo)) {
    mostrarErrorCampo(inputTitulo, "errorTitulo", "El título debe incluir al menos una letra.");
    return false;
  }
  mostrarErrorCampo(inputTitulo, "errorTitulo", "");
  return true;
}

// Valida que se haya elegido una opción del select de categoría
function validarCategoria() {
  if (selectCategoria.value === "") {
    mostrarErrorCampo(selectCategoria, "errorCategoria", "Debes seleccionar una categoría.");
    return false;
  }
  mostrarErrorCampo(selectCategoria, "errorCategoria", "");
  return true;
}

// Valida que la fecha no esté vacía
function validarFecha() {
  const valor = inputFecha.value;
  if (valor === "") {
    mostrarErrorCampo(inputFecha, "errorFecha", "Debes indicar una fecha para la actividad.");
    return false;
  }

  const anio = Number(valor.split("-")[0]);
  if (anio < 2026 || anio > 2027) {
    mostrarErrorCampo(inputFecha, "errorFecha", "La fecha debe estar entre los años 2026 y 2027.");
    return false;
  }

  mostrarErrorCampo(inputFecha, "errorFecha", "");
  return true;
}

// Valida que los cupos no estén vacíos, sean solo dígitos y estén entre 5 y 500
function validarCupos() {
  const texto = inputCupos.value.trim();
  if (texto === "") {
    mostrarErrorCampo(inputCupos, "errorCupos", "Los cupos disponibles son obligatorios.");
    return false;
  }
  if (!/^\d+$/.test(texto)) {
    mostrarErrorCampo(inputCupos, "errorCupos", "Solo se permiten dígitos, sin decimales ni letras.");
    return false;
  }
  const numero = Number(texto);
  if (numero < 5 || numero > 500) {
    mostrarErrorCampo(inputCupos, "errorCupos", "Los cupos deben estar entre 5 y 500.");
    return false;
  }
  mostrarErrorCampo(inputCupos, "errorCupos", "");
  return true;
}

// Valida que el lugar no esté vacío, tenga al menos 5 caracteres e incluya al menos una letra
function validarLugar() {
  const lugar = inputLugar.value.trim();
  if (lugar === "") {
    mostrarErrorCampo(inputLugar, "errorLugar", "El lugar o plataforma es obligatorio.");
    return false;
  }
  if (lugar.length < 5) {
    mostrarErrorCampo(inputLugar, "errorLugar", "El lugar o plataforma debe tener al menos 5 caracteres.");
    return false;
  }
  if (!patronTieneLetra.test(lugar)) {
    mostrarErrorCampo(inputLugar, "errorLugar", "El lugar debe incluir al menos una letra.");
    return false;
  }
  mostrarErrorCampo(inputLugar, "errorLugar", "");
  return true;
}
// Valida que el organizador no esté vacío, tenga al menos 4 caracteres e incluya al menos una letra
function validarOrganizador() {
  const organizador = inputOrganizador.value.trim();
  if (organizador === "") {
    mostrarErrorCampo(inputOrganizador, "errorOrganizador", "El organizador responsable es obligatorio.");
    return false;
  }
  if (organizador.length < 4) {
    mostrarErrorCampo(inputOrganizador, "errorOrganizador", "El organizador debe tener al menos 4 caracteres.");
    return false;
  }
  if (!patronTieneLetra.test(organizador)) {
    mostrarErrorCampo(inputOrganizador, "errorOrganizador", "El organizador debe incluir al menos una letra.");
    return false;
  }
  mostrarErrorCampo(inputOrganizador, "errorOrganizador", "");
  return true;
}

// Valida que haya al menos un radio button de modalidad seleccionado
function validarModalidad() {
  const radioSeleccionado = document.querySelector('input[name="modalidad"]:checked');
  if (!radioSeleccionado) {
    mostrarErrorCampo(null, "errorModalidad", "Selecciona la modalidad (Presencial o En línea).");
    return false;
  }
  mostrarErrorCampo(null, "errorModalidad", "");
  return true;
}

// Valida que se haya marcado al menos una casilla de público dirigido
function validarDirigido() {
  const marcados = document.querySelectorAll('input[name="dirigido"]:checked');
  if (marcados.length === 0) {
    mostrarErrorCampo(null, "errorDirigido", "Marca al menos un grupo de público dirigido.");
    return false;
  }
  mostrarErrorCampo(null, "errorDirigido", "");
  return true;
}

// Valida que la descripción tenga al menos 15 caracteres
function validarDescripcion() {
  const valor = textareaDescripcion.value.trim();
  if (valor === "") {
    mostrarErrorCampo(textareaDescripcion, "errorDescripcion", "La descripción no puede quedar vacía.");
    return false;
  }
  if (valor.length < 15) {
    mostrarErrorCampo(
      textareaDescripcion,
      "errorDescripcion",
      "Escribe una descripción más detallada (mínimo 15 caracteres).",
    );
    return false;
  }

  mostrarErrorCampo(textareaDescripcion, "errorDescripcion", "");
  return true;
}

// Convierte un título en un identificador limpio
function generarIdDesdeTitulo(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Guarda el arreglo actualizado en localStorage y refresca la tabla en pantalla
function guardarEnStorage() {
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(actividades));
  aplicarFiltros();
}

// Procesa el envío del formulario: valida todos los campos y crea o actualiza la actividad
function guardarActividad(event) {
  event.preventDefault();

  const resultadosValidacion = [
    validarTitulo(),
    validarCategoria(),
    validarFecha(),
    validarCupos(),
    validarLugar(),
    validarOrganizador(),
    validarModalidad(),
    validarDirigido(),
    validarDescripcion(),
  ];

  if (resultadosValidacion.includes(false)) {
    return;
  }

  const modalidadElegida = document.querySelector('input[name="modalidad"]:checked').value;
  const listaDirigido = [];
  document.querySelectorAll('input[name="dirigido"]:checked').forEach((check) => {
    listaDirigido.push(check.value);
  });

  const esEdicion = inputId.value !== "";
  const idFinal = esEdicion ? inputId.value : `${generarIdDesdeTitulo(inputTitulo.value)}-${Date.now()}`;

  if (esEdicion) {
    const existeRegistro = actividades.some((item) => item.id === idFinal);
    if (!existeRegistro) {
      alert("La actividad que intentabas editar ya no existe.");
      cerrarFormulario();
      return;
    }
  }

  const registroActividad = {
    id: idFinal,
    titulo: inputTitulo.value.trim(),
    categoria: selectCategoria.value,
    fecha: inputFecha.value,
    cupos: Number(inputCupos.value),
    lugar: inputLugar.value.trim(),
    organizador: inputOrganizador.value.trim(),
    modalidad: modalidadElegida,
    dirigidoA: listaDirigido,
    descripcion: textareaDescripcion.value.trim(),
  };

  if (esEdicion) {
    actividades = actividades.map((item) => (item.id === idFinal ? registroActividad : item));
  } else {
    actividades.push(registroActividad);
  }

  guardarEnStorage();
  cerrarFormulario();
}

// Crea una celda <td> con el texto indicado asignado mediante textContent
function crearCeldaTexto(texto) {
  const celda = document.createElement("td");
  celda.textContent = texto;
  return celda;
}

// Dibuja las filas de la tabla HTML
function renderizarTabla(lista) {
  cuerpoTabla.innerHTML = "";
  contadorRegistros.textContent = `${lista.length} ${lista.length === 1 ? "actividad" : "actividades"}`;

  if (lista.length === 0) {
    const filaVacia = document.createElement("tr");
    const celdaVacia = document.createElement("td");
    celdaVacia.colSpan = 8;
    celdaVacia.classList.add("celda-vacia");
    celdaVacia.textContent = "No se encontraron actividades con los filtros actuales.";
    filaVacia.appendChild(celdaVacia);
    cuerpoTabla.appendChild(filaVacia);
    return;
  }

  lista.forEach((act) => {
    const fila = document.createElement("tr");

    const celdaTitulo = document.createElement("td");
    const etiquetaStrong = document.createElement("strong");
    etiquetaStrong.textContent = act.titulo;
    celdaTitulo.appendChild(etiquetaStrong);

    const celdaAcciones = document.createElement("td");
    const contenedorBotones = document.createElement("div");
    contenedorBotones.classList.add("acciones-fila");

    const botonEditar = document.createElement("button");
    botonEditar.type = "button";
    botonEditar.classList.add("btn-editar");
    botonEditar.textContent = "Editar";
    botonEditar.addEventListener("click", () => editarActividad(act.id));

    const botonEliminar = document.createElement("button");
    botonEliminar.type = "button";
    botonEliminar.classList.add("btn-eliminar");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.addEventListener("click", () => eliminarActividad(act.id));

    contenedorBotones.appendChild(botonEditar);
    contenedorBotones.appendChild(botonEliminar);
    celdaAcciones.appendChild(contenedorBotones);

    fila.appendChild(celdaTitulo);
    fila.appendChild(crearCeldaTexto(act.categoria));
    fila.appendChild(crearCeldaTexto(act.fecha));
    fila.appendChild(crearCeldaTexto(act.cupos));
    fila.appendChild(crearCeldaTexto(act.modalidad));
    fila.appendChild(crearCeldaTexto(act.dirigidoA.join(", ")));
    fila.appendChild(crearCeldaTexto(act.lugar));
    fila.appendChild(celdaAcciones);

    cuerpoTabla.appendChild(fila);
  });
}

// Filtra el arreglo principal combinando el texto del buscador y el select de categoría
function aplicarFiltros() {
  const textoBuscado = buscarActividad.value.trim().toLowerCase();
  const categoriaElegida = filtroCategoria.value;

  const filtradas = actividades.filter((act) => {
    const coincideTexto =
      act.titulo.toLowerCase().includes(textoBuscado) || act.lugar.toLowerCase().includes(textoBuscado);
    const coincideCategoria = categoriaElegida === "" || act.categoria === categoriaElegida;
    return coincideTexto && coincideCategoria;
  });

  renderizarTabla(filtradas);
}

// Busca una actividad por su id y carga todos sus datos en el formulario para editarla
function editarActividad(id) {
  const encontrada = actividades.find((item) => item.id === id);
  if (!encontrada) return;

  limpiarErrores();
  tituloFormulario.textContent = "Editar actividad cultural";

  inputId.value = encontrada.id;
  inputTitulo.value = encontrada.titulo;
  selectCategoria.value = encontrada.categoria;
  inputFecha.value = encontrada.fecha;
  inputCupos.value = encontrada.cupos;
  inputLugar.value = encontrada.lugar;
  inputOrganizador.value = encontrada.organizador;
  textareaDescripcion.value = encontrada.descripcion;

  document.querySelectorAll('input[name="modalidad"]').forEach((radio) => {
    radio.checked = radio.value === encontrada.modalidad;
  });

  document.querySelectorAll('input[name="dirigido"]').forEach((check) => {
    check.checked = encontrada.dirigidoA.includes(check.value);
  });

  panelFormulario.classList.add("visible");
  panelFormulario.scrollIntoView({ behavior: "smooth" });
}

// Solicita confirmación al usuario
function eliminarActividad(id) {
  const encontrada = actividades.find((item) => item.id === id);
  if (!encontrada) return;

  if (!confirm(`¿Seguro que deseas eliminar la actividad "${encontrada.titulo}"?`)) {
    return;
  }

  actividades = actividades.filter((item) => item.id !== id);

  if (inputId.value === id) {
    cerrarFormulario();
  }

  guardarEnStorage();
}

// Registro de eventos de botones, filtros y validaciones en tiempo real
btnNuevaActividad.addEventListener("click", abrirFormularioNuevo);
btnCancelar.addEventListener("click", cerrarFormulario);
formActividad.addEventListener("submit", guardarActividad);

buscarActividad.addEventListener("input", aplicarFiltros);
filtroCategoria.addEventListener("change", aplicarFiltros);

inputTitulo.addEventListener("input", validarTitulo);
selectCategoria.addEventListener("change", validarCategoria);
inputFecha.addEventListener("change", validarFecha);
inputCupos.addEventListener("input", validarCupos);
inputLugar.addEventListener("input", validarLugar);
inputOrganizador.addEventListener("input", validarOrganizador);
textareaDescripcion.addEventListener("input", validarDescripcion);

document.querySelectorAll('input[name="modalidad"]').forEach((radio) => {
  radio.addEventListener("change", validarModalidad);
});

document.querySelectorAll('input[name="dirigido"]').forEach((check) => {
  check.addEventListener("change", validarDirigido);
});

// Carga inicial de la tabla al abrir la página
aplicarFiltros();
