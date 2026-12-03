// Funciones de apoyo usadas por varios componentes.

export const iniciales = (nombre) =>
  nombre
    .split(' ')
    .map((p) => p.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

export const textoLugares = (n) => (n === 0 ? 'Sin lugares' : n === 1 ? '1 lugar' : `${n} lugares`);

export const textoCarrera = (rol) => {
  const carrera = rol.carrera === 'Cualquier carrera' ? 'cualquier carrera' : rol.carrera;
  return `${rol.lugares === 1 ? 'Estudiante' : 'Estudiantes'} de ${carrera}`;
};

// Días y franjas horarias que comparten las actividades y la disponibilidad del perfil.
export const DIAS = [
  { id: 'lun', corto: 'L', nombre: 'Lunes' },
  { id: 'mar', corto: 'M', nombre: 'Martes' },
  { id: 'mie', corto: 'M', nombre: 'Miércoles' },
  { id: 'jue', corto: 'J', nombre: 'Jueves' },
  { id: 'vie', corto: 'V', nombre: 'Viernes' },
  { id: 'sab', corto: 'S', nombre: 'Sábado' },
  { id: 'dom', corto: 'D', nombre: 'Domingo' },
];

export const FRANJAS = [
  { id: 'manana', nombre: 'Mañana', horas: '7 a 12 h' },
  { id: 'tarde', nombre: 'Tarde', horas: '12 a 17 h' },
  { id: 'noche', nombre: 'Noche', horas: '17 a 21 h' },
];

// Se fija el mediodía local para que la zona horaria no recorra la fecha un día.
const aFecha = (iso) => new Date(`${iso}T12:00:00`);

const formatoCorto = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'short' });

// Devuelve el día y el mes abreviado por separado, por ejemplo { dia: '5', mes: 'dic' }.
export const partesFecha = (iso) => {
  if (!iso) return { dia: '', mes: '' };
  const partes = formatoCorto.formatToParts(aFecha(iso));
  const valor = (tipo) => partes.find((p) => p.type === tipo)?.value ?? '';
  return { dia: valor('day'), mes: valor('month').replace('.', '') };
};

// Texto visible de la fecha, por ejemplo "5 dic".
export const fechaCorta = (iso) => {
  if (!iso) return 'Fecha por definir';
  const { dia, mes } = partesFecha(iso);
  return `${dia} ${mes}`;
};

// Id del día de la semana de una fecha, con los mismos ids de DIAS: "2026-12-10" da "jue".
const DIAS_DESDE_DOMINGO = ['dom', 'lun', 'mar', 'mie', 'jue', 'vie', 'sab'];
export const diaDeFecha = (iso) => DIAS_DESDE_DOMINGO[aFecha(iso).getDay()];

const listaConY = new Intl.ListFormat('es-MX', { type: 'conjunction' });

// Texto del horario a partir de días y franja, por ejemplo "Martes y jueves, tarde".
export const textoHorario = (dias, franja) => {
  const nombres = DIAS.filter((d) => dias.includes(d.id)).map((d) => d.nombre.toLowerCase());
  const nombreFranja = FRANJAS.find((f) => f.id === franja)?.nombre.toLowerCase();
  if (nombres.length === 0 || !nombreFranja) return '';
  const lista = listaConY.format(nombres);
  return `${lista.charAt(0).toUpperCase()}${lista.slice(1)}, ${nombreFranja}`;
};

// Fecha de hoy en formato AAAA-MM-DD según la hora local.
export const hoyISO = () => {
  const d = new Date();
  const dos = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
};

// Solo se aceptan correos institucionales de estudiantes de la BUAP.
export const esCorreoBUAP = (correo) => /^[^@\s]+@(alumno|alm)\.buap\.mx$/.test(correo.trim().toLowerCase());

// Toma el primer nombre del correo: de ana.lopez@alumno.buap.mx resulta "Ana".
export const nombreDesdeCorreo = (correo) => {
  const primero = correo.trim().split('@')[0].split(/[._]/)[0] || 'Estudiante';
  return primero.charAt(0).toUpperCase() + primero.slice(1);
};
