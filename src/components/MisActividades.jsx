import { useRef, useState } from 'react';
import Icono from './Icono.jsx';
import Enlace from './Enlace.jsx';
import { categoriaDe } from '../data/categorias.js';
import { fechaCorta } from '../utils.js';
import { textoEstado } from '../solicitudes.js';

const PESTANAS = ['publicadas', 'solicitadas', 'guardadas'];

export default function MisActividades({ actividades, usuario, guardadas, solicitudes }) {
  const porId = new Map(actividades.map((a) => [a.id, a]));
  const publicadas = actividades.filter((a) => a.autor === usuario.correo);
  const enviadas = solicitudes
    .filter((s) => s.solicitante.correo === usuario.correo && porId.has(s.actividadId))
    .map((s) => ({ solicitud: s, actividad: porId.get(s.actividadId) }));
  const misGuardadas = guardadas.map((id) => porId.get(id)).filter(Boolean);
  const pendientesDe = (a) => solicitudes.filter((s) => s.actividadId === a.id && s.estado === 'pendiente').length;
  const totalPendientes = publicadas.reduce((t, a) => t + pendientesDe(a), 0);

  const listas = { publicadas: publicadas.length, solicitadas: enviadas.length, guardadas: misGuardadas.length };
  // Se abre la primera pestaña que tenga algo; si todas están vacías, Publicadas.
  const [activa, setActiva] = useState(() => PESTANAS.find((p) => listas[p] > 0) ?? 'publicadas');
  const botones = useRef({});

  // Flechas, Inicio y Fin mueven entre pestañas, como indica el patrón de pestañas de WAI-ARIA.
  const alTecla = (e) => {
    const i = PESTANAS.indexOf(activa);
    const destino = {
      ArrowRight: PESTANAS[(i + 1) % PESTANAS.length],
      ArrowLeft: PESTANAS[(i - 1 + PESTANAS.length) % PESTANAS.length],
      Home: PESTANAS[0],
      End: PESTANAS[PESTANAS.length - 1],
    }[e.key];
    if (!destino) return;
    e.preventDefault();
    setActiva(destino);
    botones.current[destino]?.focus();
  };

  const etiquetas = {
    publicadas: (
      <>
        Publicadas ({publicadas.length})
        {totalPendientes > 0 && (
          <span className="pestana__aviso">
            {totalPendientes === 1 ? '1 solicitud por responder' : `${totalPendientes} solicitudes por responder`}
          </span>
        )}
      </>
    ),
    solicitadas: <>Solicitadas ({enviadas.length})</>,
    guardadas: <>Guardadas ({misGuardadas.length})</>,
  };

  return (
    <main className="contenedor contenedor--medio mis-actividades">
      <h1 className="titulo-2">Mis actividades</h1>

      <div role="tablist" aria-label="Mis actividades" className="pestanas" onKeyDown={alTecla}>
        {PESTANAS.map((p) => (
          <button
            key={p}
            ref={(el) => { botones.current[p] = el; }}
            type="button"
            role="tab"
            id={`pestana-${p}`}
            aria-selected={activa === p}
            aria-controls={`panel-${p}`}
            tabIndex={activa === p ? 0 : -1}
            className="pestana"
            onClick={() => setActiva(p)}
          >
            {etiquetas[p]}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${activa}`} aria-labelledby={`pestana-${activa}`} className="pestanas__panel" tabIndex={0}>
        {activa === 'publicadas' && (
          publicadas.length === 0 ? (
            <Vacio texto="Aún no publicas ninguna actividad. Cuando lo hagas, aquí verás quién pide unirse." enlace="/publicar" accion="Publicar una actividad" />
          ) : (
            publicadas.map((a) => {
              const n = pendientesDe(a);
              return (
                <Fila key={a.id} actividad={a}>
                  <span className={`pastilla ${n > 0 ? 'pastilla--amarilla' : 'pastilla--azul'}`}>
                    {n === 0 ? 'Sin solicitudes por responder' : n === 1 ? '1 solicitud por responder' : `${n} solicitudes por responder`}
                  </span>
                </Fila>
              );
            })
          )
        )}

        {activa === 'solicitadas' && (
          enviadas.length === 0 ? (
            <Vacio texto="Aún no pides unirte a ninguna actividad." enlace="/" accion="Explorar el catálogo" />
          ) : (
            enviadas.map(({ solicitud, actividad }) => (
              <Fila key={solicitud.id} actividad={actividad} detalle={`Aplicaste a: ${solicitud.rol}`}>
                <span className={`estado estado--${solicitud.estado}`}>{textoEstado[solicitud.estado]}</span>
              </Fila>
            ))
          )
        )}

        {activa === 'guardadas' && (
          misGuardadas.length === 0 ? (
            <Vacio texto="Aún no guardas actividades. Usa el corazón de cada actividad para tenerla a mano." enlace="/" accion="Explorar el catálogo" />
          ) : (
            misGuardadas.map((a) => <Fila key={a.id} actividad={a} />)
          )
        )}
      </div>
    </main>
  );
}

function Fila({ actividad, detalle, children }) {
  const cat = categoriaDe(actividad.cat);
  return (
    <article className="fila-actividad">
      <span aria-hidden="true" className="fila-actividad__icono" style={{ background: cat.bg, color: cat.fg }}>
        <Icono trazo={cat.icon} tamano={26} />
      </span>
      <div className="fila-actividad__texto">
        <h2 className="titulo-4">{actividad.title}</h2>
        <span className="texto-tenue">{fechaCorta(actividad.fechaISO)} · {actividad.campus}</span>
        {detalle && <span className="texto-pequeno">{detalle}</span>}
      </div>
      {children}
      <Enlace a={`/actividad/${actividad.id}`} className="boton boton--oscuro" aria-label={`Abrir ${actividad.title}`}>Abrir</Enlace>
    </article>
  );
}

function Vacio({ texto, enlace, accion }) {
  return (
    <div className="vacio">
      <p className="texto-cuerpo">{texto}</p>
      <Enlace a={enlace} className="boton boton--oscuro">{accion}</Enlace>
    </div>
  );
}
