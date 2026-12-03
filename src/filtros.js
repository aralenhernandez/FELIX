import { categorias, categoriaDe } from './data/categorias.js';
import { esCompatible, tieneDisponibilidad } from './horario.js';

// Opciones de cada grupo de filtros. Dentro de un grupo basta con cumplir una opción;
// entre grupos deben cumplirse todos.
export const GRUPOS_FILTRO = [
  {
    id: 'campus',
    titulo: 'Campus',
    opciones: [
      { valor: 'CU', etiqueta: 'CU' },
      { valor: 'CU2', etiqueta: 'CU2' },
      { valor: 'Centro', etiqueta: 'Centro' },
      { valor: 'En línea', etiqueta: 'En línea' },
    ],
  },
  {
    id: 'tipo',
    titulo: 'Tipo',
    opciones: [
      { valor: 'Proyecto', etiqueta: 'Proyecto' },
      { valor: 'Evento', etiqueta: 'Evento' },
      { valor: 'Concurso', etiqueta: 'Concurso' },
    ],
  },
  {
    id: 'area',
    titulo: 'Área',
    opciones: categorias.map((c) => ({ valor: c.id, etiqueta: c.name })),
  },
  {
    id: 'horario',
    titulo: 'Horario',
    opciones: [
      { valor: 'manana', etiqueta: 'Mañana' },
      { valor: 'tarde', etiqueta: 'Tarde' },
      { valor: 'noche', etiqueta: 'Noche' },
      { valor: 'finde', etiqueta: 'Fin de semana' },
    ],
  },
];

export const FILTROS_VACIOS = { campus: [], tipo: [], area: [], horario: [], compatibles: false };

export const etiquetaDe = (grupo, valor) =>
  GRUPOS_FILTRO.find((g) => g.id === grupo)?.opciones.find((o) => o.valor === valor)?.etiqueta ?? valor;

const FRANJAS_FILTRO = ['manana', 'tarde', 'noche'];
const DIAS_FINDE = ['sab', 'dom'];

// "Fin de semana" acota los días y las franjas acotan la hora: con Tarde y Fin de semana
// marcados se ven solo las actividades de sábado o domingo por la tarde.
const cumpleHorario = (a, seleccion) => {
  const franjas = seleccion.filter((v) => FRANJAS_FILTRO.includes(v));
  const soloFinde = seleccion.includes('finde');
  if (franjas.length > 0 && !franjas.includes(a.franja)) return false;
  if (soloFinde && !(a.dias ?? []).some((d) => DIAS_FINDE.includes(d))) return false;
  return true;
};

const coincideBusqueda = (a, busqueda) => {
  const q = busqueda.trim().toLowerCase();
  if (!q) return true;
  const texto = [a.title, a.fac, a.campus, a.type, categoriaDe(a.cat).name, ...a.roles.map((r) => `${r.perfil} ${r.carrera}`)]
    .join(' ')
    .toLowerCase();
  return texto.includes(q);
};

export const cumpleFiltros = (a, filtros, usuario, busqueda = '') => {
  if (!coincideBusqueda(a, busqueda)) return false;
  if (filtros.campus.length > 0 && !filtros.campus.includes(a.campus)) return false;
  if (filtros.tipo.length > 0 && !filtros.tipo.includes(a.type)) return false;
  if (filtros.area.length > 0 && !filtros.area.includes(a.cat)) return false;
  if (filtros.horario.length > 0 && !cumpleHorario(a, filtros.horario)) return false;
  if (filtros.compatibles && tieneDisponibilidad(usuario) && !esCompatible(a, usuario.disponibilidad)) return false;
  return true;
};

// Cada casilla marcada cuenta como un filtro activo.
export const contarActivos = (filtros, usuario) =>
  GRUPOS_FILTRO.reduce((total, g) => total + filtros[g.id].length, 0) +
  (filtros.compatibles && tieneDisponibilidad(usuario) ? 1 : 0);

// Lista de filtros activos, cada uno con lo necesario para quitarlo por separado.
export const filtrosActivos = (filtros, usuario) => {
  const lista = GRUPOS_FILTRO.flatMap((g) =>
    filtros[g.id].map((valor) => ({
      etiqueta: etiquetaDe(g.id, valor),
      quitar: (f) => ({ ...f, [g.id]: f[g.id].filter((v) => v !== valor) }),
    }))
  );
  if (filtros.compatibles && tieneDisponibilidad(usuario)) {
    lista.push({ etiqueta: 'Solo compatibles con mi horario', quitar: (f) => ({ ...f, compatibles: false }) });
  }
  return lista;
};

// Cuando no hay resultados, busca el filtro cuya eliminación devuelve más actividades.
export const mejorFiltroParaQuitar = (actividades, filtros, usuario, busqueda) => {
  let mejor = null;
  for (const activo of filtrosActivos(filtros, usuario)) {
    const sinEse = activo.quitar(filtros);
    const total = actividades.filter((a) => cumpleFiltros(a, sinEse, usuario, busqueda)).length;
    if (total > 0 && (!mejor || total > mejor.total)) mejor = { ...activo, total, filtros: sinEse };
  }
  return mejor;
};
