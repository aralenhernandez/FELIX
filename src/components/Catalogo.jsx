import TarjetaActividad from './TarjetaActividad.jsx';
import { categoriaDe } from '../data/categorias.js';

// Un solo catálogo: todos ven todas las actividades. Solo el buscador acota los resultados.
export default function Catalogo({ actividades, busqueda, usuario, guardadas, onAbrir, onGuardar, onLimpiar }) {
  const q = busqueda.trim().toLowerCase();
  const filtradas = actividades.filter((a) => {
    if (!q) return true;
    const texto = [
      a.title,
      a.fac,
      a.campus,
      categoriaDe(a.cat).name,
      ...a.roles.map((r) => `${r.perfil} ${r.carrera}`),
    ]
      .join(' ')
      .toLowerCase();
    return texto.includes(q);
  });

  // Con sesión iniciada, lo que coincide con sus intereses aparece primero.
  const enComun = (a) => !!usuario && usuario.intereses.includes(a.cat);
  const ordenadas = usuario
    ? [...filtradas.filter(enComun), ...filtradas.filter((a) => !enComun(a))]
    : filtradas;

  return (
    <section id="catalogo" className="contenedor catalogo">
      <div className="catalogo__encabezado">
        <h2 className="titulo-2">
          {usuario ? `Todo lo que está pasando, ${usuario.nombre}` : 'Todo lo que está pasando en la BUAP'}
        </h2>
        <p className="texto-tenue">
          {ordenadas.length === 1 ? '1 actividad' : `${ordenadas.length} actividades`} ·{' '}
          <span className="pastilla pastilla--amarilla">Ejemplos para el prototipo</span>
        </p>
      </div>

      {ordenadas.length === 0 ? (
        <div className="vacio">
          <h3 className="titulo-3">No encontramos nada con esa búsqueda</h3>
          <p className="texto-tenue">Prueba con otra palabra o publica tu propia actividad.</p>
          <button className="boton boton--oscuro" onClick={onLimpiar}>Ver todas</button>
        </div>
      ) : (
        <div className="rejilla">
          {ordenadas.map((a) => (
            <TarjetaActividad
              key={a.id}
              actividad={a}
              guardada={guardadas.includes(a.id)}
              enComun={enComun(a)}
              onAbrir={() => onAbrir(a.id)}
              onGuardar={() => onGuardar(a.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
