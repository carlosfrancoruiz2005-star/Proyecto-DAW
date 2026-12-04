/* Autor: Marcelo Andrés Tacuri Tumbaco */
const CLAVE_TORNEOS = "culturaug_torneos";

function datosInicialesTorneos() {
  return [
    { id: 1, nombre: "Copa Facultades de Fútbol", deporte: "Fútbol", fecha: "2026-09-14", cupos: 16, lugar: "Estadio universitario", categoria: "Masculino", requisitos: ["Carné estudiantil", "Certificado médico"], descripcion: "Torneo de fútbol por eliminación directa entre las facultades de la universidad." },
    { id: 2, nombre: "Liga Interfacultades de Básquet", deporte: "Básquet", fecha: "2026-09-21", cupos: 12, lugar: "Coliseo universitario", categoria: "Mixto", requisitos: ["Carné estudiantil", "Seguro de accidentes"], descripcion: "Liga de básquet con fase de grupos y final. Cada facultad inscribe un equipo mixto." },
    { id: 3, nombre: "Campeonato de Voleibol", deporte: "Voleibol", fecha: "2026-10-05", cupos: 10, lugar: "Cancha de usos múltiples", categoria: "Femenino", requisitos: ["Carné estudiantil", "Autorización de facultad"], descripcion: "Campeonato femenino de voleibol abierto a todas las carreras de la universidad." },
    { id: 4, nombre: "Torneo Relámpago de Ajedrez", deporte: "Ajedrez", fecha: "2026-10-12", cupos: 32, lugar: "Biblioteca central", categoria: "Mixto", requisitos: ["Carné estudiantil"], descripcion: "Partidas rápidas de ajedrez en formato suizo, con categoría para principiantes." },
    { id: 5, nombre: "Maratón Universitaria 5K", deporte: "Atletismo", fecha: "2026-11-02", cupos: 60, lugar: "Ciudadela universitaria", categoria: "Mixto", requisitos: ["Carné estudiantil", "Certificado médico", "Seguro de accidentes"], descripcion: "Carrera de 5 kilómetros por la ciudadela para estudiantes, docentes y personal." }
  ];
}


function obtenerTorneos() {
  try {
    const guardado = localStorage.getItem(CLAVE_TORNEOS);
    if (guardado === null) {
      const iniciales = datosInicialesTorneos();
      localStorage.setItem(CLAVE_TORNEOS, JSON.stringify(iniciales));
      return iniciales;
    }
    return JSON.parse(guardado);
  } catch (error) {
    return datosInicialesTorneos();
  }
}

function formatearFechaTorneo(iso) {
  const partes = iso.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}
