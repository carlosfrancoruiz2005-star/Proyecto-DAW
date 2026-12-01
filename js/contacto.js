/* contacto.js - Validación del formulario de contacto solo con JavaScript
   Autor: Nelson Steven Franco Murillo */
document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.getElementById("formulario-contacto");
  const mensajeResultado = document.getElementById("resultado-contacto");
  const contadorMensaje = document.getElementById("contador-mensaje");
  const MIN_MENSAJE = 20;
  const MAX_MENSAJE = 300;

  const campos = {
    nombre: document.getElementById("contacto-nombre"),
    correo: document.getElementById("contacto-correo"),
    asunto: document.getElementById("contacto-asunto"),
    mensaje: document.getElementById("contacto-mensaje")
  };

  const reglas = {
    nombre: function (valor) {
      if (valor === "") { return "Escribe tu nombre."; }
      if (valor.length < 3) { return "El nombre debe tener al menos 3 letras."; }
      if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü ]+$/.test(valor)) { return "El nombre solo puede tener letras y espacios."; }
      return "";
    },
    correo: function (valor) {
      if (valor === "") { return "Escribe tu correo electrónico."; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) { return "El correo no tiene un formato válido (ejemplo: nombre@correo.com)."; }
      return "";
    },
    asunto: function (valor) {
      if (valor === "") { return "Selecciona el motivo de tu mensaje."; }
      return "";
    },
    mensaje: function (valor) {
      if (valor === "") { return "Escribe tu mensaje."; }
      if (valor.length < MIN_MENSAJE) { return "El mensaje debe tener al menos " + MIN_MENSAJE + " caracteres (tienes " + valor.length + ")."; }
      if (valor.length > MAX_MENSAJE) { return "El mensaje no puede superar los " + MAX_MENSAJE + " caracteres."; }
      return "";
    }
  };

  function mostrarError(nombre, texto) {
    const campo = campos[nombre];
    const contenedor = campo.closest(".campo");
    document.getElementById("error-" + nombre).textContent = texto;
    contenedor.classList.toggle("campo-invalido", texto !== "");
  }

  function validarCampo(nombre) {
    const texto = reglas[nombre](campos[nombre].value.trim());
    mostrarError(nombre, texto);
    return texto === "";
  }

  Object.keys(campos).forEach(function (nombre) {
    campos[nombre].addEventListener("blur", function () { validarCampo(nombre); });
    campos[nombre].addEventListener("input", function () {
      if (document.getElementById("error-" + nombre).textContent !== "") { validarCampo(nombre); }
    });
  });

  campos.mensaje.addEventListener("input", function () {
    const largo = campos.mensaje.value.length;
    contadorMensaje.textContent = largo + " / " + MAX_MENSAJE + " caracteres";
    contadorMensaje.style.color = largo > MAX_MENSAJE ? "#b42318" : "";
  });

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    let todoValido = true;
    Object.keys(campos).forEach(function (nombre) {
      if (!validarCampo(nombre)) { todoValido = false; }
    });

    mensajeResultado.className = "mensaje";
    if (todoValido) {
      mensajeResultado.classList.add("mensaje-exito");
      mensajeResultado.textContent = "¡Gracias, " + campos.nombre.value.trim() + "! Tu mensaje fue registrado y te responderemos pronto (simulación académica).";
      formulario.reset();
      contadorMensaje.textContent = "0 / " + MAX_MENSAJE + " caracteres";
    } else {
      mensajeResultado.classList.add("mensaje-error");
      mensajeResultado.textContent = "Revisa los campos marcados en rojo antes de enviar.";
    }
    mensajeResultado.style.display = "block";
  });
});
