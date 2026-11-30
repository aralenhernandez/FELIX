// Funciones de apoyo usadas por varios componentes.

export const iniciales = (nombre) =>
  nombre
    .split(' ')
    .map((p) => p.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

export const textoLugares = (n) => (n === 1 ? '1 lugar' : `${n} lugares`);

export const textoCarrera = (rol) => {
  const carrera = rol.carrera === 'Cualquier carrera' ? 'cualquier carrera' : rol.carrera;
  return `${rol.lugares === 1 ? 'Estudiante' : 'Estudiantes'} de ${carrera}`;
};

// Solo se aceptan correos institucionales de estudiantes de la BUAP.
export const esCorreoBUAP = (correo) => /^[^@\s]+@(alumno|alm)\.buap\.mx$/.test(correo.trim().toLowerCase());

// "ana.lopez@alumno.buap.mx" -> "Ana"
export const nombreDesdeCorreo = (correo) => {
  const primero = correo.trim().split('@')[0].split(/[._]/)[0] || 'Estudiante';
  return primero.charAt(0).toUpperCase() + primero.slice(1);
};
