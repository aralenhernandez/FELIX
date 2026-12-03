import { carreras } from './data/carreras.js';
import { categorias } from './data/categorias.js';
import { DIAS, FRANJAS } from './utils.js';
import { claveHorario } from './horario.js';

export const CAMPUS_PERFIL = ['CU', 'CU2', 'Centro'];
export const SEMESTRES = Array.from({ length: 12 }, (_, i) => i + 1);

export const MAX_NOMBRE = 40;
export const MAX_HABILIDADES = 10;
export const MAX_LARGO_HABILIDAD = 30;

export const perfilVacio = (nombre = '') => ({
  nombre,
  carrera: '',
  semestre: '',
  campus: '',
  habilidades: [],
  disponibilidad: [],
  intereses: [],
});

// Agrega a la lista las habilidades escritas separadas por coma, sin repetir y respetando los límites.
export const agregarHabilidades = (lista, texto) => {
  const nuevas = texto
    .split(',')
    .map((h) => h.trim().replace(/\s+/g, ' ').slice(0, MAX_LARGO_HABILIDAD))
    .filter(Boolean);
  const resultado = [...lista];
  for (const h of nuevas) {
    const repetida = resultado.some((x) => x.toLowerCase() === h.toLowerCase());
    if (!repetida && resultado.length < MAX_HABILIDADES) resultado.push(h);
  }
  return resultado;
};

// Errores del paso de perfil, en el orden en que aparecen los campos.
// Cada clave es el id del campo que debe recibir el foco.
export const validarDatosPerfil = (p) => {
  const errores = {};
  if (!p.nombre.trim()) errores.nombre = 'Escribe cómo quieres que te vean los demás.';
  if (!carreras.includes(p.carrera)) errores.carrera = 'Elige tu carrera de la lista.';
  if (!SEMESTRES.includes(Number(p.semestre))) errores.semestre = 'Elige tu semestre.';
  if (!CAMPUS_PERFIL.includes(p.campus)) errores.campus = 'Elige el campus donde tomas la mayoría de tus clases.';
  return errores;
};

export const validarPreferencias = (p) => {
  const errores = {};
  if (p.disponibilidad.length === 0) errores.disponibilidad = 'Marca al menos un día y una franja en que puedas reunirte.';
  if (p.intereses.length === 0) errores.intereses = 'Elige al menos un área que te interese.';
  return errores;
};

// Id del elemento que recibe el foco cuando un grupo tiene error.
export const ID_FOCO = {
  nombre: 'perfil-nombre',
  carrera: 'perfil-carrera',
  semestre: 'perfil-semestre',
  campus: `perfil-campus-${CAMPUS_PERFIL[0]}`,
  disponibilidad: `disp-${claveHorario(DIAS[0].id, FRANJAS[0].id)}`,
  intereses: `interes-${categorias[0].id}`,
};

export const enfocarPrimerError = (errores) => {
  const primero = Object.keys(errores)[0];
  if (!primero) return;
  requestAnimationFrame(() => document.getElementById(ID_FOCO[primero])?.focus());
};

// Deja solo los datos que la aplicación reconoce, con los tipos correctos.
export const limpiarPerfil = (p) => ({
  nombre: p.nombre.trim().slice(0, MAX_NOMBRE),
  carrera: p.carrera,
  semestre: Number(p.semestre),
  campus: p.campus,
  habilidades: agregarHabilidades([], p.habilidades.join(',')),
  disponibilidad: p.disponibilidad.filter((c) => DIAS.some((d) => FRANJAS.some((f) => claveHorario(d.id, f.id) === c))),
  intereses: p.intereses.filter((id) => categorias.some((c) => c.id === id)),
});
