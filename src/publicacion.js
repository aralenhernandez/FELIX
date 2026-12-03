import { CUALQUIER_CARRERA, carreraCorta, carreras, facultadDe } from './data/carreras.js';
import { categorias } from './data/categorias.js';
import { CAMPUS, TIPOS } from './almacen.js';
import { DIAS, FRANJAS, diaDeFecha, fechaCorta, hoyISO, textoHorario } from './utils.js';

// Datos del formulario de publicar, su validación y la actividad que resulta.

export const LIMITES = { titulo: 80, desc: 600, lugar: 120, perfil: 40, tarea: 150, lugares: 10, roles: 5 };
export const EN_LINEA = 'En línea';

export const rolVacio = () => ({ perfil: '', carrera: CUALQUIER_CARRERA, lugares: '1', tarea: '' });

export const formularioVacio = () => ({
  titulo: '',
  desc: '',
  cat: categorias[0].id,
  tipo: TIPOS[0],
  fecha: '',
  dias: [],
  franja: '',
  campus: CAMPUS[0],
  lugar: '',
  aDistancia: false,
  roles: [rolVacio()],
});

// Se puede publicar hasta un año adelante; la comparación es de texto porque el formato es AAAA-MM-DD.
export const fechaMaxima = (hoy) => `${Number(hoy.slice(0, 4)) + 1}${hoy.slice(4)}`;

const esFecha = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
const lugaresValidos = (v) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= 1 && n <= LIMITES.lugares;
};

// Id del control que recibe el foco cuando ese campo tiene un error.
export const idDeCampo = (campo) => {
  if (campo === 'dias') return `pub-dia-${DIAS[0].id}`;
  if (campo === 'franja') return `pub-franja-${FRANJAS[0].id}`;
  return `pub-${campo}`;
};

// Los errores se devuelven en el orden del formulario, para enfocar el primero.
export function validarPublicacion(d, hoy = hoyISO()) {
  const e = {};
  if (!d.titulo.trim()) e.titulo = 'Escribe un título.';
  if (!d.desc.trim()) e.desc = 'Describe la actividad: para qué es y qué falta para completarla.';

  if (!d.fecha) e.fecha = 'Elige la fecha de la primera reunión.';
  else if (!esFecha(d.fecha)) e.fecha = 'Escribe una fecha válida.';
  else if (d.fecha < hoy) e.fecha = 'La fecha no puede ser anterior a hoy.';
  else if (d.fecha > fechaMaxima(hoy)) e.fecha = 'Elige una fecha dentro del próximo año.';

  if (d.dias.length === 0) {
    e.dias = 'Marca al menos un día.';
  } else if (!e.fecha && !d.dias.includes(diaDeFecha(d.fecha))) {
    const dia = DIAS.find((x) => x.id === diaDeFecha(d.fecha)).nombre.toLowerCase();
    e.dias = `El ${fechaCorta(d.fecha)} cae en ${dia}: márcalo también o cambia la fecha.`;
  }
  if (!FRANJAS.some((f) => f.id === d.franja)) e.franja = 'Elige si se reúnen en la mañana, la tarde o la noche.';

  if (!d.lugar.trim()) {
    e.lugar = d.campus === EN_LINEA ? 'Escribe en qué plataforma se reúnen.' : 'Escribe dónde se reúnen, por ejemplo el edificio y el salón.';
  }

  const vistos = new Set();
  d.roles.forEach((r, i) => {
    const nombre = r.perfil.trim().toLowerCase();
    if (!nombre) e[`perfil-${i}`] = 'Escribe qué perfil buscas.';
    else if (vistos.has(nombre)) e[`perfil-${i}`] = 'Ya hay un perfil con este nombre.';
    vistos.add(nombre);
    if (!lugaresValidos(r.lugares)) e[`lugares-${i}`] = `De 1 a ${LIMITES.lugares}.`;
  });
  return e;
}

const rolesListos = (roles) =>
  roles.map((r) => ({
    perfil: r.perfil.trim().slice(0, LIMITES.perfil),
    carrera: carreras.includes(r.carrera) ? r.carrera : CUALQUIER_CARRERA,
    lugares: lugaresValidos(r.lugares) ? Number(r.lugares) : 1,
    tarea: r.tarea.trim().slice(0, LIMITES.tarea),
  }));

// Arma la actividad con los mismos campos que las de ejemplo, para que participe en filtros y horario.
export function crearActividad(d, usuario, id = Date.now()) {
  const roles = rolesListos(d.roles);
  return {
    id,
    autor: usuario.correo,
    cat: d.cat,
    type: d.tipo,
    title: d.titulo.trim().slice(0, LIMITES.titulo),
    fac: facultadDe(usuario.carrera),
    campus: d.campus,
    fechaISO: d.fecha,
    dias: DIAS.filter((x) => d.dias.includes(x.id)).map((x) => x.id),
    franja: d.franja,
    when: textoHorario(d.dias, d.franja),
    place: d.lugar.trim().slice(0, LIMITES.lugar),
    aDistancia: d.campus === EN_LINEA || d.aDistancia,
    spots: roles.reduce((t, r) => t + r.lugares, 0),
    desc: d.desc.trim().slice(0, LIMITES.desc),
    steps: [],
    org: `${usuario.nombre} · ${usuario.semestre}.º semestre, ${carreraCorta(usuario.carrera)}`,
    roles,
    integrantes: [{ nombre: usuario.nombre, carrera: usuario.carrera }],
  };
}

// Versión tolerante para la vista previa: rellena lo que todavía no se escribe.
export function vistaPrevia(d, usuario) {
  const actividad = crearActividad(d, usuario, 0);
  const conPerfil = actividad.roles.filter((r) => r.perfil);
  const roles = conPerfil.length > 0 ? conPerfil : [{ perfil: 'Perfil que buscas', carrera: CUALQUIER_CARRERA, lugares: 1, tarea: '' }];
  return {
    ...actividad,
    title: actividad.title || 'Título de tu actividad',
    fechaISO: esFecha(d.fecha) ? d.fecha : null,
    roles,
    spots: roles.reduce((t, r) => t + r.lugares, 0),
  };
}
