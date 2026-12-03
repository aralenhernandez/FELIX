import { useRef, useState } from 'react';
import Icono, { ICONOS } from './Icono.jsx';
import Enlace from './Enlace.jsx';
import { categoriaDe } from '../data/categorias.js';
import { fechaCorta, iniciales, textoCarrera, textoLugares } from '../utils.js';
import { MAX_MENSAJE, rolSugerido, rolesDisponibles, textoEstado } from '../solicitudes.js';

export default function DetalleActividad({
  actividad, usuario, guardada, solicitudPropia, solicitudesRecibidas,
  onEntrar, onGuardar, onSolicitar, onAceptar, onRechazar,
}) {
  const cat = categoriaDe(actividad.cat);
  const esMia = !!usuario && actividad.autor === usuario.correo;

  return (
    <main className="contenedor detalle">
      <Enlace a="/" regresar className="enlace-volver">← Volver al catálogo</Enlace>

      <div className="detalle__portada" style={{ background: cat.bg, color: cat.fg }}>
        <Icono trazo={cat.icon} tamano={340} grosor={1} className="detalle__icono-fondo" />
        <span className="pastilla pastilla--blanca">{actividad.type} · {cat.name}</span>
        <h1 className="detalle__titulo">{actividad.title}</h1>
      </div>

      <div className="detalle__columnas">
        <div className="detalle__principal">
          <section className="panel">
            <h2 className="titulo-3">De qué se trata</h2>
            <p className="texto-cuerpo texto-usuario">{actividad.desc}</p>

            {actividad.steps?.length > 0 && (
              <>
                <h3 className="titulo-4">Qué vamos a hacer</h3>
                <ol className="pasos">
                  {actividad.steps.map((paso, i) => (
                    <li key={i}>
                      <span aria-hidden="true" className="pasos__numero">{i + 1}</span>
                      <span>{paso}</span>
                    </li>
                  ))}
                </ol>
              </>
            )}

            <h3 className="titulo-4">A quién buscamos</h3>
            <div className="roles">
              {actividad.roles.map((rol) => (
                <div key={rol.perfil} className="rol">
                  <span className="rol__perfil">
                    {rol.perfil} · {rol.lugares > 0 ? textoLugares(rol.lugares) : 'Completo'}
                  </span>
                  <span className="rol__carrera">{textoCarrera(rol)}</span>
                  {rol.tarea && <span className="rol__tarea">{rol.tarea}</span>}
                </div>
              ))}
            </div>
          </section>

          {usuario ? (
            <section className="panel">
              <h2 className="titulo-3">Detalles completos</h2>
              <div className="datos">
                <Dato etiqueta="Organiza" valor={actividad.org} />
                <Dato etiqueta="Lugar exacto" valor={actividad.place} />
                <Dato etiqueta="Horario" valor={actividad.when} />
              </div>
              <h3 className="etiqueta-dato">Integrantes actuales</h3>
              <ul className="integrantes">
                {actividad.integrantes.map((m, i) => (
                  <li key={`${m.nombre}-${i}`} className="integrante">
                    <span aria-hidden="true" className="avatar">{iniciales(m.nombre)}</span>
                    <span>
                      {m.nombre}
                      {m.carrera && <span className="integrante__carrera">{m.carrera}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ) : (
            <section className="panel panel--bloqueado">
              <div className="fila-centrada">
                <span aria-hidden="true" className="candado"><Icono trazo={ICONOS.candado} tamano={22} /></span>
                <h2 className="titulo-3">Detalles solo para estudiantes verificados</h2>
              </div>
              {['Organiza', 'Lugar exacto', 'Horario', 'Integrantes'].map((t, i) => (
                <div key={t} className="fila-bloqueada">
                  <span>{t}</span>
                  <span aria-hidden="true" className="barra-oculta" style={{ maxWidth: 300 - i * 45 }} />
                </div>
              ))}
              <p className="texto-cuerpo">
                Regístrate con tu correo institucional para ver quién organiza, dónde y cuándo, y para pedir integrarte.
              </p>
              <button type="button" className="boton boton--naranja boton--grande" onClick={onEntrar}>
                Regístrate para ver los detalles
              </button>
            </section>
          )}
        </div>

        <aside className="panel detalle__lateral">
          <Linea etiqueta="Fecha" valor={fechaCorta(actividad.fechaISO)} />
          <Linea etiqueta="Campus" valor={actividad.campus} />
          <Linea etiqueta="Facultad" valor={actividad.fac} />
          <Linea etiqueta="Disponibles" valor={textoLugares(actividad.spots)} />

          {!usuario && (
            <button type="button" className="boton boton--oscuro boton--bloque" onClick={onEntrar}>
              Entrar para integrarme
            </button>
          )}
          {esMia && (
            <PanelSolicitudes actividad={actividad} solicitudes={solicitudesRecibidas} onAceptar={onAceptar} onRechazar={onRechazar} />
          )}
          {usuario && !esMia && (
            <SolicitarUnirse actividad={actividad} usuario={usuario} solicitud={solicitudPropia} onSolicitar={onSolicitar} />
          )}

          <button type="button" className="boton boton--contorno boton--bloque boton-guardar" onClick={onGuardar} aria-pressed={guardada}>
            <Icono trazo={ICONOS.corazon} tamano={18} relleno={guardada ? 'currentColor' : 'none'} />
            Guardar en Mis actividades
          </button>
        </aside>
      </div>
    </main>
  );
}

// Para un estudiante que no organiza: muestra el estado de su solicitud o el formulario para enviarla.
function SolicitarUnirse({ actividad, usuario, solicitud, onSolicitar }) {
  const [abierto, setAbierto] = useState(false);
  const [rol, setRol] = useState(() => rolSugerido(actividad, usuario.carrera));
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const disponibles = rolesDisponibles(actividad);

  if (solicitud) {
    const clase = solicitud.estado === 'aceptada' ? 'nota nota--verde' : solicitud.estado === 'rechazada' ? 'nota nota--roja' : 'nota nota--amarilla';
    const textos = {
      pendiente: 'Solicitud enviada. Te avisaremos aquí cuando quien organiza responda.',
      aceptada: 'Te aceptaron en esta actividad. Quien organiza te escribirá a tu correo institucional.',
      rechazada: 'Esta vez no te aceptaron. Puedes buscar otra actividad en el catálogo.',
    };
    return (
      <div className="estado-solicitud">
        <p role="status" className={clase}>{textos[solicitud.estado]}</p>
        <p className="texto-pequeno">Aplicaste a: {solicitud.rol}</p>
        {solicitud.mensaje && <p className="mensaje-solicitud texto-usuario">{solicitud.mensaje}</p>}
      </div>
    );
  }

  if (disponibles.length === 0) {
    return <p className="nota nota--amarilla">Esta actividad ya completó su equipo.</p>;
  }

  if (!abierto) {
    return (
      <button type="button" className="boton boton--naranja boton--bloque" onClick={() => setAbierto(true)}>
        Solicitar unirse
      </button>
    );
  }

  const enviar = (e) => {
    e.preventDefault();
    if (!mensaje.trim()) {
      setError('Escribe un mensaje breve: qué te interesa y qué puedes aportar.');
      document.getElementById('mensaje-solicitud')?.focus();
      return;
    }
    onSolicitar({ rol, mensaje });
  };

  return (
    <form onSubmit={enviar} className="formulario-corto" noValidate>
      {disponibles.length > 1 && (
        <div className="campo">
          <label htmlFor="rol-solicitud">Perfil al que aplicas</label>
          <select id="rol-solicitud" value={rol} onChange={(e) => setRol(e.target.value)}>
            {disponibles.map((r) => <option key={r.perfil} value={r.perfil}>{r.perfil}</option>)}
          </select>
        </div>
      )}
      <div className="campo">
        <label htmlFor="mensaje-solicitud">Mensaje para quien organiza</label>
        <textarea
          id="mensaje-solicitud"
          rows={4}
          maxLength={MAX_MENSAJE}
          value={mensaje}
          onChange={(e) => {
            setMensaje(e.target.value);
            if (error) setError('');
          }}
          placeholder="Qué te interesa de la actividad y qué puedes aportar"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'error-mensaje-solicitud' : undefined}
        />
        {error && <p id="error-mensaje-solicitud" className="error-campo">{error}</p>}
      </div>
      <button type="submit" className="boton boton--naranja boton--bloque">Enviar solicitud</button>
      <button type="button" className="boton boton--texto" onClick={() => setAbierto(false)}>Cancelar</button>
    </form>
  );
}

// Para quien organiza: solicitudes pendientes con Aceptar y Rechazar, y debajo las ya respondidas.
function PanelSolicitudes({ actividad, solicitudes, onAceptar, onRechazar }) {
  const titulo = useRef(null);
  const pendientes = solicitudes.filter((s) => s.estado === 'pendiente');
  const respondidas = solicitudes.filter((s) => s.estado !== 'pendiente');

  // El botón pulsado desaparece al responder; el foco pasa al título del panel para no perderse.
  const responder = (accion, id) => {
    accion(id);
    requestAnimationFrame(() => titulo.current?.focus());
  };

  return (
    <section className="solicitudes" aria-labelledby="titulo-solicitudes">
      <h2 id="titulo-solicitudes" className="titulo-4" ref={titulo} tabIndex={-1}>
        Solicitudes{pendientes.length > 0 && ` (${pendientes.length} ${pendientes.length === 1 ? 'pendiente' : 'pendientes'})`}
      </h2>
      {solicitudes.length === 0 && <p className="texto-pequeno">Aún no hay solicitudes para esta actividad.</p>}

      {pendientes.length > 0 && (
        <ul className="solicitudes__lista">
          {pendientes.map((s) => {
            const rol = actividad.roles.find((r) => r.perfil === s.rol);
            const sinLugar = !rol || rol.lugares <= 0;
            return (
              <li key={s.id} className="solicitud">
                <div className="solicitud__encabezado">
                  <strong>{s.solicitante.nombre}</strong>
                  {s.ejemplo && <span className="pastilla pastilla--azul">Solicitud de ejemplo</span>}
                </div>
                <p className="texto-pequeno">
                  {[s.solicitante.carrera, s.solicitante.campus].filter(Boolean).join(' · ')}
                </p>
                <p className="texto-pequeno">Aplica a: {s.rol}</p>
                {s.mensaje && <p className="mensaje-solicitud texto-usuario">{s.mensaje}</p>}
                {sinLugar && <p className="texto-pequeno">El perfil {s.rol} ya está completo.</p>}
                <div className="solicitud__acciones">
                  <button
                    type="button"
                    className="boton boton--oscuro"
                    disabled={sinLugar}
                    onClick={() => responder(onAceptar, s.id)}
                    aria-label={`Aceptar a ${s.solicitante.nombre}`}
                  >
                    Aceptar
                  </button>
                  <button
                    type="button"
                    className="boton boton--contorno"
                    onClick={() => responder(onRechazar, s.id)}
                    aria-label={`Rechazar a ${s.solicitante.nombre}`}
                  >
                    Rechazar
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {respondidas.length > 0 && (
        <>
          <h3 className="etiqueta-dato">Respondidas</h3>
          <ul className="solicitudes__respondidas">
            {respondidas.map((s) => (
              <li key={s.id}>
                {s.solicitante.nombre} · {s.rol} · <span className={`estado estado--${s.estado}`}>{textoEstado[s.estado]}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

function Dato({ etiqueta, valor }) {
  return (
    <div className="dato">
      <span className="etiqueta-dato">{etiqueta}</span>
      <span className="dato__valor texto-usuario">{valor}</span>
    </div>
  );
}

function Linea({ etiqueta, valor }) {
  return (
    <div className="linea">
      <span className="texto-tenue">{etiqueta}</span>
      <strong>{valor}</strong>
    </div>
  );
}
