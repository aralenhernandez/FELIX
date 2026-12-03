import Icono, { ICONOS } from './Icono.jsx';
import Enlace from './Enlace.jsx';
import { categoriaDe } from '../data/categorias.js';
import { fechaCorta, textoCarrera, textoLugares } from '../utils.js';

// Con vistaPrevia, la tarjeta del formulario de publicar: sin botón de guardar ni enlace.
export default function TarjetaActividad({ actividad, guardada, coincide, onGuardar, vistaPrevia = false }) {
  const cat = categoriaDe(actividad.cat);
  // En la tarjeta solo se anuncian los perfiles que todavía tienen lugar.
  const abiertos = actividad.roles.filter((rol) => rol.lugares > 0);
  return (
    <article className="tarjeta">
      <div className="tarjeta__portada" style={{ background: cat.bg, color: cat.fg }}>
        <Icono trazo={cat.icon} tamano={210} grosor={1.1} className="tarjeta__icono-fondo" />
        <span className="pastilla pastilla--blanca tarjeta__tipo">{actividad.type}</span>
        {!vistaPrevia && (
          <button
            type="button"
            className="boton-icono tarjeta__guardar"
            onClick={onGuardar}
            aria-pressed={guardada}
            aria-label={`${guardada ? 'Quitar de guardados' : 'Guardar'}: ${actividad.title}`}
            style={{ color: guardada ? '#C2185B' : '#0E1B3D' }}
          >
            <Icono trazo={ICONOS.corazon} tamano={22} relleno={guardada ? '#C2185B' : 'none'} />
          </button>
        )}
        <span className="tarjeta__categoria">{cat.name}</span>
      </div>

      <div className="tarjeta__cuerpo">
        {coincide && <span className="pastilla pastilla--verde">Coincide con tu horario</span>}
        <h3 className="tarjeta__titulo">{actividad.title}</h3>
        <p className="texto-tenue">{actividad.fac} · {actividad.campus}</p>

        <div className="se-busca">
          <span className="se-busca__titulo">Se busca</span>
          {abiertos.length > 0 ? (
            <div className="se-busca__lista">
              {abiertos.map((rol) => (
                <div key={rol.perfil} className="rol-mini">
                  <span className="rol-mini__perfil">{rol.perfil} · {textoLugares(rol.lugares)}</span>
                  <span className="rol-mini__carrera">{textoCarrera(rol)}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="texto-pequeno">El equipo ya está completo.</p>
          )}
        </div>

        <div className="tarjeta__pie">
          <span className="tarjeta__fecha">{fechaCorta(actividad.fechaISO)} · {textoLugares(actividad.spots)}</span>
          {vistaPrevia ? (
            <span className="boton boton--oscuro">Ver más</span>
          ) : (
            <Enlace a={`/actividad/${actividad.id}`} className="boton boton--oscuro" aria-label={`Ver más sobre ${actividad.title}`}>
              Ver más
            </Enlace>
          )}
        </div>
      </div>
    </article>
  );
}
