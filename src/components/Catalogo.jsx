import TarjetaActividad from './TarjetaActividad.jsx';
import Filtros from './Filtros.jsx';
import { FILTROS_VACIOS, contarActivos, cumpleFiltros, filtrosActivos, mejorFiltroParaQuitar } from '../filtros.js';
import { esCompatible, tieneDisponibilidad } from '../horario.js';

const textoActividades = (n) => (n === 1 ? '1 actividad' : `${n} actividades`);

// Las actividades sin fecha van al final.
const porFecha = (a, b) => (a.fechaISO ?? '9999').localeCompare(b.fechaISO ?? '9999');

export default function Catalogo({
  actividades, busqueda, filtros, usuario, guardadas,
  onFiltrar, onAbrir, onGuardar, onLimpiarBusqueda, onPublicar,
}) {
  const filtradas = actividades.filter((a) => cumpleFiltros(a, filtros, usuario, busqueda)).sort(porFecha);

  // Con perfil completo, lo que coincide con su horario y además con sus intereses aparece primero;
  // el resto conserva el orden por fecha.
  const coincide = (a) => tieneDisponibilidad(usuario) && esCompatible(a, usuario.disponibilidad);
  const destacada = (a) => coincide(a) && usuario.intereses.includes(a.cat);
  const ordenadas = usuario ? [...filtradas.filter(destacada), ...filtradas.filter((a) => !destacada(a))] : filtradas;

  const activos = contarActivos(filtros, usuario);
  const hayBusqueda = busqueda.trim() !== '';
  const acotado = activos > 0 || hayBusqueda;
  const quitarFiltros = () => onFiltrar(FILTROS_VACIOS);

  return (
    <section id="catalogo" className="contenedor catalogo" aria-labelledby="titulo-catalogo">
      <div className="catalogo__encabezado">
        <h2 id="titulo-catalogo" className="titulo-2">Actividades abiertas</h2>
        <div className="catalogo__conteo">
          <p className="texto-tenue" aria-live="polite">
            {acotado ? `${ordenadas.length} de ${textoActividades(actividades.length)}` : textoActividades(actividades.length)}
          </p>
          {activos > 0 && (
            <button type="button" className="boton boton--texto" onClick={quitarFiltros}>Quitar filtros</button>
          )}
        </div>
      </div>

      <div className="catalogo__cuerpo">
        <Filtros
          filtros={filtros}
          onCambiar={onFiltrar}
          activos={activos}
          totalResultados={ordenadas.length}
          usuario={usuario}
        />

        <div className="catalogo__resultados">
          {ordenadas.length === 0 ? (
            <SinResultados
              actividades={actividades}
              filtros={filtros}
              usuario={usuario}
              busqueda={busqueda}
              onFiltrar={onFiltrar}
              onQuitarFiltros={quitarFiltros}
              onLimpiarBusqueda={onLimpiarBusqueda}
              onPublicar={onPublicar}
            />
          ) : (
            <div className="rejilla">
              {ordenadas.map((a) => (
                <TarjetaActividad
                  key={a.id}
                  actividad={a}
                  guardada={guardadas.includes(a.id)}
                  coincide={coincide(a)}
                  onAbrir={() => onAbrir(a.id)}
                  onGuardar={() => onGuardar(a.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// Estado vacío que dice qué filtro quitar para volver a ver resultados.
function SinResultados({ actividades, filtros, usuario, busqueda, onFiltrar, onQuitarFiltros, onLimpiarBusqueda, onPublicar }) {
  const activos = filtrosActivos(filtros, usuario);
  const hayBusqueda = busqueda.trim() !== '';
  const sugerencia = mejorFiltroParaQuitar(actividades, filtros, usuario, busqueda);

  const criterios = [...(hayBusqueda ? [`la búsqueda «${busqueda.trim()}»`] : []), ...activos.map((f) => f.etiqueta)];

  let indicacion;
  if (sugerencia) {
    indicacion = `Quita el filtro ${sugerencia.etiqueta} y verás ${textoActividades(sugerencia.total)}, o publica la tuya.`;
  } else if (hayBusqueda && activos.length === 0) {
    indicacion = 'Prueba con otra palabra, por ejemplo el nombre de una carrera, o publica la tuya.';
  } else {
    indicacion = 'Quita algunos filtros o publica la tuya.';
  }

  return (
    <div className="vacio" role="status">
      <h3 className="titulo-3">Ninguna actividad coincide con {unirConY(criterios)}</h3>
      <p className="texto-cuerpo">{indicacion}</p>
      <div className="vacio__acciones">
        {sugerencia && (
          <button type="button" className="boton boton--oscuro" onClick={() => onFiltrar(sugerencia.filtros)}>
            Quitar {sugerencia.etiqueta}
          </button>
        )}
        {activos.length > 0 && (
          <button type="button" className="boton boton--contorno" onClick={onQuitarFiltros}>Quitar filtros</button>
        )}
        {hayBusqueda && (
          <button type="button" className="boton boton--contorno" onClick={onLimpiarBusqueda}>Borrar búsqueda</button>
        )}
        <button type="button" className="boton boton--texto" onClick={onPublicar}>Publicar una actividad</button>
      </div>
    </div>
  );
}

const unirConY = (lista) => {
  if (lista.length <= 1) return lista[0] ?? 'esos criterios';
  return `${lista.slice(0, -1).join(', ')} y ${lista[lista.length - 1]}`;
};
