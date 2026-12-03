import Icono from './Icono.jsx';
import Enlace from './Enlace.jsx';
import { categoriaDe } from '../data/categorias.js';
import { fechaCorta } from '../utils.js';

export default function MisActividades({ actividades, usuario, guardadas, solicitadas }) {
  const esMia = (a) => a.autor === usuario.correo;
  const mias = actividades.filter((a) => esMia(a) || guardadas.includes(a.id) || solicitadas.includes(a.id));
  const estado = (a) => (esMia(a) ? 'Publicada por ti' : solicitadas.includes(a.id) ? 'Solicitud pendiente' : 'Guardada');

  return (
    <main className="contenedor contenedor--medio mis-actividades">
      <h1 className="titulo-2">Mis actividades</h1>
      {mias.length === 0 ? (
        <div className="vacio">
          <p className="texto-cuerpo">Aún no guardas ni solicitas nada. Explora el catálogo y encuentra algo en común.</p>
          <Enlace a="/" className="boton boton--oscuro">Explorar</Enlace>
        </div>
      ) : (
        mias.map((a) => {
          const cat = categoriaDe(a.cat);
          return (
            <article key={a.id} className="fila-actividad">
              <span aria-hidden="true" className="fila-actividad__icono" style={{ background: cat.bg, color: cat.fg }}>
                <Icono trazo={cat.icon} tamano={26} />
              </span>
              <div className="fila-actividad__texto">
                <h2 className="titulo-4">{a.title}</h2>
                <span className="texto-tenue">{fechaCorta(a.fechaISO)} · {a.campus}</span>
              </div>
              <span className="pastilla pastilla--azul">{estado(a)}</span>
              <Enlace a={`/actividad/${a.id}`} className="boton boton--oscuro" aria-label={`Abrir ${a.title}`}>Abrir</Enlace>
            </article>
          );
        })
      )}
    </main>
  );
}
