import { CUALQUIER_CARRERA, carreraCorta, carreras } from './data/carreras.js';

// Solicitud: { id, actividadId, rol, mensaje, estado, fecha, solicitante: { nombre, carrera, campus, correo? }, ejemplo }
// rol es el perfil al que se aplica; correo solo existe cuando la envía el usuario de esta sesión.

export const ESTADOS = ['pendiente', 'aceptada', 'rechazada'];
export const MAX_MENSAJE = 500;

// Simulación para la demo: tiempo tras el cual una solicitud enviada por el usuario pasa sola a "aceptada".
export const DEMORA_ACEPTACION_MS = 8000;

export const nuevoId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

export const rolesDisponibles = (actividad) => actividad.roles.filter((r) => r.lugares > 0);

// Perfil sugerido al pedir unirse: el que busca la carrera del estudiante; si no hay, el primero con lugar.
export const rolSugerido = (actividad, carrera) => {
  const disponibles = rolesDisponibles(actividad);
  return (disponibles.find((r) => r.carrera === carrera) ?? disponibles[0])?.perfil ?? '';
};

export const crearSolicitud = ({ actividad, usuario, rol, mensaje }) => ({
  id: nuevoId(),
  actividadId: actividad.id,
  rol,
  mensaje: mensaje.trim().slice(0, MAX_MENSAJE),
  estado: 'pendiente',
  fecha: new Date().toISOString(),
  solicitante: { nombre: usuario.nombre, carrera: usuario.carrera, campus: usuario.campus, correo: usuario.correo },
  ejemplo: false,
});

const NOMBRES_EJEMPLO = ['Valeria M.', 'Jorge P.'];
const CAMPUS_EJEMPLO = ['CU', 'CU2'];
const MENSAJES_EJEMPLO = [
  (carrera, perfil) => `Hola. Estudio ${carrera} y me interesa el perfil de ${perfil}. Puedo reunirme en el horario que propones.`,
  (carrera, perfil) => `Me gustaría sumarme en ${perfil}. Soy de ${carrera} y el semestre pasado trabajé en un proyecto parecido.`,
];

// Dos solicitudes de ejemplo para que quien publica pueda probar aceptar y rechazar.
// Cada una viene de una carrera distinta entre sí y distinta de la de quien publica.
export function solicitudesDeEjemplo(actividad, carreraAutor) {
  const usadas = new Set([carreraAutor]);
  const elegirCarrera = (preferida) => {
    if (preferida && preferida !== CUALQUIER_CARRERA && !usadas.has(preferida)) return preferida;
    return carreras.find((c) => !usadas.has(c));
  };

  return NOMBRES_EJEMPLO.map((nombre, i) => {
    const rol = actividad.roles[i] ?? actividad.roles[0];
    const carrera = elegirCarrera(rol.carrera);
    usadas.add(carrera);
    return {
      id: nuevoId(),
      actividadId: actividad.id,
      rol: rol.perfil,
      mensaje: MENSAJES_EJEMPLO[i](carreraCorta(carrera), rol.perfil),
      estado: 'pendiente',
      fecha: new Date().toISOString(),
      solicitante: { nombre, carrera, campus: CAMPUS_EJEMPLO[i] },
      ejemplo: true,
    };
  });
}

// Aplica la aceptación a la actividad: resta un lugar al perfil y al total, y suma a la persona al equipo.
// Devuelve null si ese perfil ya no tiene lugares.
export function aceptarEnActividad(actividad, solicitud) {
  const rol = actividad.roles.find((r) => r.perfil === solicitud.rol);
  if (!rol || rol.lugares <= 0) return null;
  return {
    ...actividad,
    spots: Math.max(0, actividad.spots - 1),
    roles: actividad.roles.map((r) => (r === rol ? { ...r, lugares: r.lugares - 1 } : r)),
    integrantes: [...actividad.integrantes, { nombre: solicitud.solicitante.nombre, carrera: solicitud.solicitante.carrera }],
  };
}

export const textoEstado = { pendiente: 'Pendiente', aceptada: 'Aceptada', rechazada: 'Rechazada' };
