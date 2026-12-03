// Coincidencia entre el horario de una actividad y la disponibilidad del estudiante.
// La disponibilidad se guarda como una lista de claves "dia-franja", por ejemplo ["mar-tarde", "jue-tarde"].

export const claveHorario = (dia, franja) => `${dia}-${franja}`;

// Días de la actividad en los que el estudiante está libre en la misma franja.
export const diasCoincidentes = (actividad, disponibilidad = []) =>
  (actividad.dias ?? []).filter((dia) => disponibilidad.includes(claveHorario(dia, actividad.franja)));

export const esCompatible = (actividad, disponibilidad = []) =>
  diasCoincidentes(actividad, disponibilidad).length > 0;

export const tieneDisponibilidad = (usuario) => (usuario?.disponibilidad?.length ?? 0) > 0;
