
// =====================================
// UNIACTIVA - INSCRIPCIONES
// Autor: Franco Ruiz Carlos
// =====================================

// Seleccionar elementos del documento
const botonRequisitos = document.getElementById("btnRequisitos");
const mensajeRequisitos = document.getElementById("mensajeRequisitos");

// Evento click
botonRequisitos.addEventListener("click", function () {

    // Mostrar u ocultar el mensaje
    if (mensajeRequisitos.style.display === "block") {

        mensajeRequisitos.style.display = "none";
        botonRequisitos.textContent = "Consultar recomendaciones";

    } else {

        mensajeRequisitos.style.display = "block";
        botonRequisitos.textContent = "Ocultar recomendaciones";

    }

});
