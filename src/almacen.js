import { categorias } from './data/categorias.js';
import { CUALQUIER_CARRERA, carreras } from './data/carreras.js';
import { DIAS, FRANJAS, esCorreoBUAP } from './utils.js';
import { CAMPUS_PERFIL, limpiarPerfil, validarDatosPerfil, validarPreferencias } from './perfil.js';
import { ESTADOS, MAX_MENSAJE } from './solicitudes.js';

// Persistencia en localStorage. Todo lo que se lee se valida campo por campo: si el contenido
// se corrompe o alguien lo edita a mano, se descarta lo inválido y la aplicación sigue funcionando.

const CLAVE = 'fenix:v1';
const VERSION = 1;
const MAX_PUBLICADAS = 50;
const MAX_IDS = 500;
const MAX_SOLICITUDES = 500;

export const TIPOS = ['Proyecto', 'Evento', 'Concurso'];
export const CAMPUS = ['CU', 'CU2', 'Centro', 'En línea'];

export const estadoVacio = () => ({ usuario: null, publicadas: [], guardadas: [], solicitudes: [] });

const esObjeto = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const texto = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const lista = (v) => (Array.isArray(v) ? v : []);
const entero = (v, min, max) => (Number.isSafeInteger(v) && v >= min && v <= max ? v : null);
const idsValidos = (v) => [...new Set(lista(v).filter((id) => entero(id, 1, Number.MAX_SAFE_INTEGER) !== null))].slice(0, MAX_IDS);

function limpiarUsuario(u) {
  if (!esObjeto(u) || typeof u.correo !== 'string' || !esCorreoBUAP(u.correo)) return null;
  const perfil = limpiarPerfil({
    nombre: texto(u.nombre, 100),
    carrera: texto(u.carrera, 100),
    semestre: u.semestre,
    campus: texto(u.campus, 20),
    habilidades: lista(u.habilidades).filter((h) => typeof h === 'string'),
    disponibilidad: lista(u.disponibilidad).filter((c) => typeof c === 'string'),
    intereses: lista(u.intereses).filter((c) => typeof c === 'string'),
  });
  const errores = { ...validarDatosPerfil(perfil), ...validarPreferencias(perfil) };
  if (Object.keys(errores).length > 0) return null;
  return { correo: u.correo.trim().toLowerCase(), ...perfil };
}

function limpiarRol(r) {
  if (!esObjeto(r)) return null;
  const perfil = texto(r.perfil, 80);
  const carrera = texto(r.carrera, 100);
  const lugares = entero(r.lugares, 0, 50);
  if (!perfil || lugares === null) return null;
  return {
    perfil,
    carrera: carreras.includes(carrera) ? carrera : CUALQUIER_CARRERA,
    lugares,
    tarea: texto(r.tarea, 300),
  };
}

// Valida una actividad publicada por el usuario. Devuelve null si le falta algo indispensable.
export function limpiarActividad(a) {
  if (!esObjeto(a)) return null;
  const id = entero(a.id, 1, Number.MAX_SAFE_INTEGER);
  const autor = typeof a.autor === 'string' && esCorreoBUAP(a.autor) ? a.autor.trim().toLowerCase() : null;
  const title = texto(a.title, 120);
  const roles = lista(a.roles).map(limpiarRol).filter(Boolean).slice(0, 10);
  if (!id || !autor || !title || roles.length === 0) return null;

  const fechaISO = typeof a.fechaISO === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(a.fechaISO) ? a.fechaISO : null;
  return {
    id,
    autor,
    cat: categorias.some((c) => c.id === a.cat) ? a.cat : categorias[0].id,
    type: TIPOS.includes(a.type) ? a.type : TIPOS[0],
    title,
    fac: texto(a.fac, 100),
    campus: CAMPUS.includes(a.campus) ? a.campus : CAMPUS[0],
    fechaISO,
    dias: lista(a.dias).filter((d) => DIAS.some((x) => x.id === d)),
    franja: FRANJAS.some((f) => f.id === a.franja) ? a.franja : null,
    spots: entero(a.spots, 0, 500) ?? roles.reduce((t, r) => t + r.lugares, 0),
    desc: texto(a.desc, 2000),
    steps: lista(a.steps).map((s) => texto(s, 200)).filter(Boolean).slice(0, 10),
    org: texto(a.org, 120),
    place: texto(a.place, 160),
    aDistancia: a.aDistancia === true,
    when: texto(a.when, 120),
    roles,
    integrantes: limpiarIntegrantes(a),
  };
}

function limpiarIntegrantes(a) {
  // Las versiones anteriores guardaban solo nombres en "members"; se convierten sin carrera.
  const origen = Array.isArray(a.integrantes) ? a.integrantes : lista(a.members).map((nombre) => ({ nombre, carrera: '' }));
  return origen
    .filter(esObjeto)
    .map((i) => ({ nombre: texto(i.nombre, 60), carrera: carreras.includes(i.carrera) ? i.carrera : '' }))
    .filter((i) => i.nombre)
    .slice(0, 60);
}

const ID_SOLICITUD = /^[A-Za-z0-9-]{1,64}$/;

function limpiarSolicitud(s) {
  if (!esObjeto(s) || typeof s.id !== 'string' || !ID_SOLICITUD.test(s.id)) return null;
  const actividadId = entero(s.actividadId, 1, Number.MAX_SAFE_INTEGER);
  const fecha = typeof s.fecha === 'string' && !Number.isNaN(Date.parse(s.fecha)) ? new Date(s.fecha).toISOString() : null;
  const p = esObjeto(s.solicitante) ? s.solicitante : {};
  const nombre = texto(p.nombre, 60);
  if (!actividadId || !fecha || !nombre || !ESTADOS.includes(s.estado)) return null;
  const correo = typeof p.correo === 'string' && esCorreoBUAP(p.correo) ? p.correo.trim().toLowerCase() : undefined;
  return {
    id: s.id,
    actividadId,
    rol: texto(s.rol, 80),
    mensaje: texto(s.mensaje, MAX_MENSAJE),
    estado: s.estado,
    fecha,
    solicitante: {
      nombre,
      carrera: carreras.includes(p.carrera) ? p.carrera : '',
      campus: CAMPUS_PERFIL.includes(p.campus) ? p.campus : '',
      ...(correo ? { correo } : {}),
    },
    ejemplo: s.ejemplo === true,
  };
}

export function cargarEstado() {
  try {
    const guardado = window.localStorage.getItem(CLAVE);
    if (!guardado) return estadoVacio();
    const datos = JSON.parse(guardado);
    if (!esObjeto(datos) || datos.version !== VERSION) return estadoVacio();
    return {
      usuario: limpiarUsuario(datos.usuario),
      publicadas: lista(datos.publicadas).map(limpiarActividad).filter(Boolean).slice(0, MAX_PUBLICADAS),
      guardadas: idsValidos(datos.guardadas),
      solicitudes: lista(datos.solicitudes).map(limpiarSolicitud).filter(Boolean).slice(0, MAX_SOLICITUDES),
    };
  } catch {
    // JSON inválido o almacenamiento bloqueado (por ejemplo, en modo privado): se empieza de cero.
    return estadoVacio();
  }
}

export function guardarEstado(estado) {
  try {
    window.localStorage.setItem(CLAVE, JSON.stringify({ version: VERSION, ...estado }));
  } catch {
    // Sin espacio o almacenamiento bloqueado: la aplicación sigue funcionando en memoria.
  }
}

export function borrarEstado() {
  try {
    window.localStorage.removeItem(CLAVE);
  } catch {
    // Si no se puede borrar, la recarga mostrará los datos que hubiera; no hay nada más que hacer.
  }
}
