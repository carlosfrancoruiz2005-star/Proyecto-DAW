//Autor: Nick Adrian Zambrano Arteaga
// Datos fijos de las 13 actividades. Cada objeto es una actividad y su "id" es el que viaja en la URL.
const actividadesCulturales = [
  {
    id: "comunidad-lectores",
    titulo: "Comunidad de lectores",
    categoria: "Literatura y tradición",
    fecha: "Viernes 24 de abril",
    horario: "14:00 a 16:00",
    lugar: "Plazoleta exterior del edificio Alejo Lascano Bahamonde, Facultad de Ciencias Médicas",
    organizador: "Dirección de Talento Humano y Jefatura de Capacitación y Evaluación del Desempeño",
    imagen: "img/comunidad-lectores.webp",
    descripcion: [
      "¿Te gusta leer y compartir tus ideas con otras personas? El Club Comunidad de Lectores es un espacio para descubrir nuevas historias, intercambiar opiniones y disfrutar de la lectura en compañía. En esta primera sesión, los participantes se reunirán para conversar sobre la obra Otra taza de chocolate caliente para el alma, de Jack Canfield y Mark Hansen, en un encuentro que invita a reflexionar y disfrutar de la literatura.",
    ],
  },
  {
    id: "cine-itinerante",
    titulo: "Cine itinerante",
    categoria: "Cine",
    fecha: "Jueves 9 de julio",
    horario: "11:00",
    lugar: "Sala de Estudio, detrás del edificio de Rectorado",
    organizador: "Decanato de Vinculación con la Sociedad y Bienestar Universitario",
    imagen: "img/cine-itinerante.webp",
    descripcion: [
      "¿Te gustaría hacer una pausa en tu rutina y disfrutar de una buena película? El Cine Itinerante llega a los Jueves Culturales de la UG para ofrecer un espacio de entretenimiento y acercar el cine a la comunidad universitaria.",
    ],
  },
  {
    id: "guerra-de-bandas",
    titulo: "Guerra de bandas",
    categoria: "Música",
    fecha: "Viernes 25 de septiembre",
    horario: "17:00",
    lugar: "Por confirmar",
    organizador: "Decanato de Vinculación con la Sociedad y Bienestar Universitario",
    imagen: "img/bandas-musicalUG.webp",
    descripcion: [
      "¡Es momento de subir el volumen y mostrar tu talento! La Guerra de Bandas de la UG invita a los grupos musicales a participar y compartir su pasión por la música en un espacio dedicado al talento universitario.",
      "La convocatoria está abierta a la espera de más detalles sobre fechas y condiciones de participación.",
    ],
  },
  {
    id: "grupo-de-baile",
    titulo: "Grupo de baile",
    categoria: "Artes escénicas",
    fecha: "19 de mayo",
    horario: "15:00",
    lugar: "Sala de baile de FACAF",
    organizador: "Decanato de Vinculación con la Sociedad y Bienestar Universitario",
    imagen: "img/grupo-baile.webp",
    descripcion: [
      "¿El baile es lo tuyo? Esta es una oportunidad para formar parte del grupo oficial de baile de la UG, demostrar tus habilidades y compartir tu pasión por la danza con otros estudiantes que disfrutan del arte y el movimiento.",
      "Anímate a participar y descubre lo que puedes lograr a través de la expresión corporal.",
    ],
  },
  {
    id: "artista-plastico",
    titulo: "Artista plástico",
    categoria: "Artes visuales",
    fecha: "Del 17 al 30 de abril",
    horario: "10:00 a 13:00",
    lugar: "Por confirmar",
    organizador: "Decanato de Vinculación con la Sociedad y Bienestar Universitario",
    imagen: "img/artista-plastico.webp",
    descripcion: [
      "¿Tienes talento para crear y expresar tus ideas a través del arte? La UG invita a los artistas plásticos a formar parte de esta convocatoria, un espacio para dar a conocer sus trabajos y compartir su creatividad con la comunidad universitaria.",
      "Si te interesa participar, puedes consultar el proceso de registro a través de los canales oficiales de Bienestar Estudiantil UG.",
    ],
  },
  {
    id: "narcovid",
    titulo: "NARCOVID",
    categoria: "Cine",
    fecha: "15 de octubre",
    horario: "16:00",
    lugar: "Supercines (sala por confirmar)",
    organizador: "Por confirmar",
    imagen: "img/documentalUG.webp",
    descripcion: [
      "Una propuesta audiovisual que invita a mirar más allá de las consecuencias visibles de las adicciones. NARCOVID es un documental realizado por estudiantes de la Universidad de Guayaquil que busca generar conciencia a través de una historia que deja un mensaje para reflexionar.",
      "Su mensaje nos recuerda que las consecuencias de este problema pueden dejar huellas que van mucho más allá de lo que imaginamos.",
    ],
  },
  {
    id: "exposicion-fotografica",
    titulo: "Exposición fotográfica",
    categoria: "Artes visuales",
    fecha: "20 de mayo",
    horario: "14:00",
    lugar: "Por confirmar",
    organizador: "Decanato de Vinculación con la Sociedad y Bienestar Universitario",
    imagen: "img/exposicion-fotografia.webp",
    descripcion: [
      "Hay historias que no necesitan palabras para ser contadas. Esta exposición reúne la fotografía, el arte y la cultura en una muestra visual que permite apreciar diferentes formas de expresión y observar el mundo desde nuevas perspectivas.",
    ],
  },
  {
    id: "abordaje-literatura",
    titulo: "Abordaje a la literatura ecuatoriana",
    categoria: "Literatura y tradición",
    fecha: "25 y 26 de agosto",
    horario: "09:30 a 15:00",
    lugar: "Aeropuerto José Joaquín de Olmedo, Arribo Internacional",
    organizador:
      "Decanato de Vinculación con la Sociedad y Bienestar Universitario, Jefatura de Arte, Cultura y Deporte y Carrera de Pedagogía de las Artes y las Humanidades",
    imagen: "img/abordaje-literatura.webp",
    descripcion: [
      "La literatura ecuatoriana es una ventana a nuestra historia, nuestras costumbres y nuestra identidad. Esta actividad propone acercar a las personas a las obras y autores que han contribuido a construir la riqueza cultural del Ecuador, a través de un recorrido por sus expresiones literarias.",
    ],
  },
  {
    id: "concierto-fin-semestre",
    titulo: "Concierto fin de semestre",
    categoria: "Música",
    fecha: "23 de julio",
    horario: "16:00",
    lugar: "TikTok Live @bienestarug",
    organizador: "Decanato de Vinculación con la Sociedad y Bienestar Universitario",
    imagen: "img/conciertoUG.webp",
    descripcion: [
      "¡Despidamos el semestre al ritmo de la música! Este concierto de cierre reúne el talento artístico en una presentación transmitida en vivo por TikTok, para que la comunidad universitaria pueda disfrutar de este encuentro musical desde cualquier lugar.",
    ],
  },
  {
    id: "festival-artistico",
    titulo: "Festival artístico",
    categoria: "Artes escénicas",
    fecha: "Jueves 2 de abril",
    horario: "10:00",
    lugar: "Sala de Estudio, detrás del edificio de Rectorado",
    organizador: "Decanato de Vinculación con la Sociedad y Bienestar Universitario",
    imagen: "img/festival-artistico.webp",
    descripcion: [
      "El arte tiene muchas formas de expresarse y este festival es una oportunidad para disfrutarlas. Como parte de los Jueves Culturales de la UG, este encuentro reúne diferentes expresiones artísticas en un espacio pensado para compartir el talento y la creatividad.",
    ],
  },
  {
    id: "dia-del-folclore",
    titulo: "Día mundial del folclore",
    categoria: "Literatura y tradición",
    fecha: "22 de agosto",
    horario: "11:00",
    lugar: "Plazoleta Universitaria",
    organizador: "Decanato de Vinculación con la Sociedad y Bienestar Universitario",
    imagen: "img/festival-folcloreUG.webp",
    descripcion: [
      "¡Celebremos aquello que nos hace únicos! El Día Mundial del Folclore es una oportunidad para reconocer las tradiciones, danzas, música, leyendas y costumbres que forman parte de nuestra identidad y mantienen vivas las raíces de nuestros pueblos.",
    ],
  },
  {
    id: "taller-guitarra",
    titulo: "Taller de guitarra",
    categoria: "Música",
    fecha: "Desde el 24 de agosto",
    horario: "Lunes y miércoles, de 9:00 a 11:00 o de 11:00 a 13:00",
    lugar: "Sala de Música, junto a la cancha de Jurisprudencia",
    organizador: "Decanato de Vinculación con la Sociedad y Bienestar Universitario",
    imagen: "img/taller-guitarraUG.webp",
    descripcion: [
      "¿Siempre has querido aprender a tocar guitarra o mejorar tus habilidades? Este taller de la modalidad vacacional artístico es una oportunidad para acercarte a la música, practicar y desarrollar tu talento con este instrumento.",
      "Cuenta con dos opciones de horario para que puedas elegir la que mejor se adapte a tu disponibilidad.",
    ],
  },
  {
    id: "taller-teatro",
    titulo: "Taller de teatro",
    categoria: "Artes escénicas",
    fecha: "Desde el 3 de agosto",
    horario: "Lunes a viernes, de 10:00 a 12:00",
    lugar: "Teatro Arawa, Chile y Chiriboga, junto a la Casona Universitaria",
    organizador: "Decanato de Vinculación con la Sociedad y Bienestar Universitario",
    imagen: "img/taller-teatralUG.webp",
    descripcion: [
      "¡Descubre todo lo que puedes expresar sobre un escenario! Este taller de la modalidad vacacional artístico invita a los estudiantes a acercarse al mundo del teatro, explorar su creatividad y desarrollar sus habilidades de interpretación.",
      "Una oportunidad para aprender, expresarse y disfrutar del arte escénico.",
    ],
  },
];

// Lee el parámetro "id" de la dirección
const parametrosUrl = new URLSearchParams(window.location.search);
const idActividad = parametrosUrl.get("id");

// Busca en el arreglo la actividad con ese id. Si no existe, el resultado queda undefined/
const actividadActual = actividadesCulturales.find((item) => item.id === idActividad);

const mensajeError = document.getElementById("mensaje-error");
const contenidoActividad = document.getElementById("contenido-actividad");
const etiquetaCategoria = document.getElementById("etiqueta-categoria");
const tituloActividad = document.getElementById("titulo-actividad");
const datoFecha = document.getElementById("dato-fecha");
const datoHorario = document.getElementById("dato-horario");
const datoLugar = document.getElementById("dato-lugar");
const imagenActividad = document.getElementById("imagen-actividad");
const infoOrganizador = document.getElementById("info-organizador");
const enlaceInscripcion = document.getElementById("enlace-inscripcion");
const botonesPestana = document.querySelectorAll(".pestana-btn");
const contenidoPestana = document.getElementById("contenido-pestana");

let pestanaActiva = "descripcion";

function mostrarActividad() {
  document.title = `${actividadActual.titulo} | Culturales UG`;
  // Rellena cada elemento de la página con los datos de la actividad
  etiquetaCategoria.textContent = actividadActual.categoria;
  tituloActividad.textContent = actividadActual.titulo;
  datoFecha.textContent = actividadActual.fecha;
  datoHorario.textContent = actividadActual.horario;
  datoLugar.textContent = actividadActual.lugar;
  imagenActividad.src = actividadActual.imagen;
  imagenActividad.alt = `Afiche de ${actividadActual.titulo}`;
  infoOrganizador.textContent = actividadActual.organizador;
  enlaceInscripcion.href = `inscripciones.html?actividad=${encodeURIComponent(actividadActual.id)}`;
}

function mostrarPestana() {
  // Según la pestaña activa, escribe un contenido distinto en el recuadro
  if (pestanaActiva === "descripcion") {
    let parrafosHtml = "";
    actividadActual.descripcion.forEach((parrafo) => {
      parrafosHtml += `<p>${parrafo}</p>`;
    });

    contenidoPestana.innerHTML = `
      <h3>Sobre la actividad</h3>
      ${parrafosHtml}
    `;
  } else if (pestanaActiva === "participar") {
    contenidoPestana.innerHTML = `
      <h3>Cómo participar</h3>
      <p>Para participar en <strong>${actividadActual.titulo}</strong>, usa el botón "Inscribirse ahora" y completa el formulario de inscripciones.</p>
      <p>Revisa la fecha, el horario y el lugar antes de asistir. Si un dato dice "Por confirmar", el afiche aún no lo indica.</p>
    `;
  }
}

function activarPestanas() {
  botonesPestana.forEach((boton) => {
    boton.addEventListener("click", function (event) {
      botonesPestana.forEach((otroBoton) => {
        otroBoton.classList.remove("pestana-activa");
      });

      event.target.classList.add("pestana-activa");
      pestanaActiva = event.target.id;
      mostrarPestana();
    });
  });
}

function mostrarError() {
  mensajeError.classList.remove("oculta");
  contenidoActividad.classList.add("oculta");
  document.title = "Actividad no encontrada | Culturales UG";
}
// Si la actividad existe, muestra la página, si no, muestra el error
if (actividadActual) {
  mostrarActividad();
  mostrarPestana();
  activarPestanas();
} else {
  mostrarError();
}
