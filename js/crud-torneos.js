/* Autor: Marcelo Andrés Tacuri Tumbaco */
document.addEventListener("DOMContentLoaded", function () {
  const CLAVE = "culturaug_torneos";
  const formulario = document.getElementById("formulario-torneo");
  const cuerpoTabla = document.getElementById("cuerpo-tabla");
  const mensajeGeneral = document.getElementById("mensaje-general");
  const botonGuardar = document.getElementById("boton-guardar");
  const botonCancelar = document.getElementById("boton-cancelar");
  const tituloFormulario = document.getElementById("titulo-formulario");
  const resumen = document.getElementById("resumen-registros");
  const filtroDeporte = document.getElementById("filtro-deporte");
  let idEnEdicion = null;

  function leer() {
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado === null) {
        const iniciales = datosInicialesTorneos();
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
    const marcado = formulario.querySelector('input[name="categoria"]:checked');
    return marcado ? marcado.value : "";
  }
  function valoresChecks() {
    return Array.from(formulario.querySelectorAll('input[name="requisitos"]:checked')).map(function (c) { return c.value; });
  }
  function formatearFecha(iso) {
    const partes = iso.split("-");
    return partes[2] + "/" + partes[1] + "/" + partes[0];
  }


  function validar(datos) {
    const errores = {};

    if (datos.nombre === "") { errores.nombre = "Escribe el nombre del torneo."; }
    else if (datos.nombre.length < 5 || datos.nombre.length > 60) { errores.nombre = "El nombre debe tener entre 5 y 60 caracteres."; }
    else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü0-9 .\-]+$/.test(datos.nombre)) { errores.nombre = "El nombre solo puede tener letras, números, espacios, puntos y guiones."; }

    if (datos.deporte === "") { errores.deporte = "Selecciona el deporte del torneo."; }

    if (datos.fecha === "") { errores.fecha = "Selecciona la fecha de inicio."; }
    else {
      const fecha = new Date(datos.fecha + "T00:00:00");
      if (isNaN(fecha.getTime())) { errores.fecha = "La fecha no es válida."; }
      else if (fecha.getFullYear() < 2026 || fecha.getFullYear() > 2030) { errores.fecha = "El año debe estar entre 2026 y 2030."; }
    }

    if (datos.cuposTexto === "") { errores.cupos = "Escribe los cupos disponibles."; }
    else if (!/^\d+$/.test(datos.cuposTexto)) { errores.cupos = "Los cupos deben ser un número entero positivo."; }
    else if (Number(datos.cuposTexto) < 2 || Number(datos.cuposTexto) > 64) { errores.cupos = "Los cupos deben estar entre 2 y 64."; }

    if (datos.lugar === "") { errores.lugar = "Escribe el lugar del torneo."; }
    else if (datos.lugar.length < 3 || datos.lugar.length > 80) { errores.lugar = "El lugar debe tener entre 3 y 80 caracteres."; }

    if (datos.categoria === "") { errores.categoria = "Elige una categoría."; }

    if (datos.requisitos.length === 0) { errores.requisitos = "Marca al menos un requisito."; }

    if (datos.descripcion === "") { errores.descripcion = "Escribe una descripción."; }
    else if (datos.descripcion.length < 10) { errores.descripcion = "La descripción debe tener al menos 10 caracteres."; }
    else if (datos.descripcion.length > 200) { errores.descripcion = "La descripción no puede superar los 200 caracteres."; }

    if (!errores.nombre && !errores.deporte) {
      const repetido = leer().some(function (t) {
        return t.id !== idEnEdicion && t.nombre.toLowerCase() === datos.nombre.toLowerCase() && t.deporte === datos.deporte;
      });
      if (repetido) { errores.nombre = "Ya existe un torneo con ese nombre en ese deporte."; }
    }
    return errores;
  }

  function leerFormulario() {
    return {
      nombre: document.getElementById("nombre").value.trim(),
      deporte: document.getElementById("deporte").value,
      fecha: document.getElementById("fecha").value,
      cuposTexto: document.getElementById("cupos").value.trim(),
      lugar: document.getElementById("lugar").value.trim(),
      categoria: valorRadio(),
      requisitos: valoresChecks(),
      descripcion: document.getElementById("descripcion").value.trim()
    };
  }


  function celda(texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    return td;
  }
  function dibujarTabla() {
    const todos = leer();
    const filtro = filtroDeporte.value;
    const lista = todos.filter(function (t) { return filtro === "" || t.deporte === filtro; });
    cuerpoTabla.innerHTML = "";

    if (lista.length === 0) {
      const fila = document.createElement("tr");
      const td = celda("No hay torneos para mostrar.");
      td.colSpan = 8;
      fila.appendChild(td);
      cuerpoTabla.appendChild(fila);
    }

    lista.forEach(function (t) {
      const fila = document.createElement("tr");
      fila.appendChild(celda(t.nombre));
      fila.appendChild(celda(t.deporte));
      fila.appendChild(celda(formatearFecha(t.fecha)));
      fila.appendChild(celda(t.cupos));
      fila.appendChild(celda(t.lugar));
      fila.appendChild(celda(t.categoria));

      const tdReq = document.createElement("td");
      t.requisitos.forEach(function (r) {
        const etiqueta = document.createElement("span");
        etiqueta.className = "etiqueta-requisito";
        etiqueta.textContent = r;
        tdReq.appendChild(etiqueta);
      });
      fila.appendChild(tdReq);

      const tdAcciones = document.createElement("td");
      tdAcciones.className = "celda-acciones";
      const editar = document.createElement("button");
      editar.type = "button";
      editar.className = "boton-secundario boton-chico";
      editar.textContent = "Editar";
      editar.addEventListener("click", function () { cargarEnFormulario(t.id); });
      const eliminar = document.createElement("button");
      eliminar.type = "button";
      eliminar.className = "boton-peligro boton-chico";
      eliminar.textContent = "Eliminar";
      eliminar.addEventListener("click", function () { eliminarRegistro(t.id); });
      const ver = document.createElement("a");
      ver.href = "detalle-deportivo.html?id=" + t.id;
      ver.className = "boton-secundario boton-chico";
      ver.textContent = "Ver detalle";
      tdAcciones.appendChild(editar);
      tdAcciones.appendChild(eliminar);
      tdAcciones.appendChild(ver);
      fila.appendChild(tdAcciones);
      cuerpoTabla.appendChild(fila);
    });

    const total = todos.length;
    resumen.textContent = total + (total === 1 ? " torneo registrado" : " torneos registrados") +
      (filtro !== "" ? " · Mostrando " + lista.length + " de " + filtro : "");
  }


  function limpiarErrores() {
    ["nombre", "deporte", "fecha", "cupos", "lugar", "categoria", "requisitos", "descripcion"].forEach(function (n) { fijarError(n, ""); });
  }
  function reiniciarFormulario() {
    formulario.reset();
    idEnEdicion = null;
    limpiarErrores();
    botonGuardar.textContent = "Guardar torneo";
    botonCancelar.style.display = "none";
    tituloFormulario.textContent = "Nuevo torneo";
  }
  function cargarEnFormulario(id) {
    const t = leer().find(function (x) { return x.id === id; });
    if (!t) { return; }
    idEnEdicion = id;
    limpiarErrores();
    document.getElementById("nombre").value = t.nombre;
    document.getElementById("deporte").value = t.deporte;
    document.getElementById("fecha").value = t.fecha;
    document.getElementById("cupos").value = t.cupos;
    document.getElementById("lugar").value = t.lugar;
    document.getElementById("descripcion").value = t.descripcion;
    formulario.querySelectorAll('input[name="categoria"]').forEach(function (r) { r.checked = r.value === t.categoria; });
    formulario.querySelectorAll('input[name="requisitos"]').forEach(function (c) { c.checked = t.requisitos.indexOf(c.value) !== -1; });
    botonGuardar.textContent = "Actualizar torneo";
    botonCancelar.style.display = "inline-block";
    tituloFormulario.textContent = "Editando torneo";
    formulario.scrollIntoView({ behavior: "smooth", block: "start" });
  }


  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const datos = leerFormulario();
    const errores = validar(datos);
    limpiarErrores();
    const campos = Object.keys(errores);
    campos.forEach(function (n) { fijarError(n, errores[n]); });
    if (campos.length > 0) {
      avisar("Hay " + campos.length + (campos.length === 1 ? " campo con error." : " campos con errores.") + " Corrígelos e inténtalo de nuevo.", "error");
      return;
    }

    const registro = {
      id: idEnEdicion === null ? Date.now() : idEnEdicion,
      nombre: datos.nombre,
      deporte: datos.deporte,
      fecha: datos.fecha,
      cupos: Number(datos.cuposTexto),
      lugar: datos.lugar,
      categoria: datos.categoria,
      requisitos: datos.requisitos,
      descripcion: datos.descripcion
    };

    const lista = leer();
    if (idEnEdicion === null) {
      lista.push(registro);
      avisar("Torneo registrado correctamente.", "exito");
    } else {
      const posicion = lista.findIndex(function (t) { return t.id === idEnEdicion; });
      lista[posicion] = registro;
      avisar("Torneo actualizado correctamente.", "exito");
    }
    guardar(lista);
    reiniciarFormulario();
    dibujarTabla();
  });

  botonCancelar.addEventListener("click", function () {
    reiniciarFormulario();
    avisar("Edición cancelada.", "exito");
  });

  filtroDeporte.addEventListener("change", dibujarTabla);


  function eliminarRegistro(id) {
    if (!window.confirm("¿Seguro que quieres eliminar este torneo?")) { return; }
    guardar(leer().filter(function (t) { return t.id !== id; }));
    if (idEnEdicion === id) { reiniciarFormulario(); }
    dibujarTabla();
    avisar("Torneo eliminado.", "exito");
  }

  dibujarTabla();
});
