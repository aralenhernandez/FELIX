import { useState } from 'react';
import Icono, { ICONOS } from './Icono.jsx';
import Enlace from './Enlace.jsx';
import { categoriaDe } from '../data/categorias.js';
import { fechaCorta, iniciales, textoCarrera, textoLugares } from '../utils.js';

export default function DetalleActividad({ actividad, usuario, guardada, solicitada, onEntrar, onGuardar, onSolicitar }) {
  const [uniendose, setUniendose] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const cat = categoriaDe(actividad.cat);
  const esMia = !!usuario && actividad.autor === usuario.correo;

  const enviar = (e) => {
    e.preventDefault();
    onSolicitar(mensaje);
    setUniendose(false);
    setMensaje('');
  };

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
            <p className="texto-cuerpo">{actividad.desc}</p>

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
                  <span className="rol__perfil">{rol.perfil} · {textoLugares(rol.lugares)}</span>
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
              <span className="etiqueta-dato">Integrantes actuales</span>
              <div className="integrantes">
                {actividad.members.map((m) => (
                  <div key={m} className="integrante">
                    <span aria-hidden="true" className="avatar">{iniciales(m)}</span>
                    <span>{m}</span>
                  </div>
                ))}
              </div>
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
              <button className="boton boton--naranja boton--grande" onClick={onEntrar}>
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
            <button className="boton boton--oscuro boton--bloque" onClick={onEntrar}>Entrar para integrarme</button>
          )}
          {usuario && esMia && (
            <div role="status" className="nota nota--amarilla">
              Tú publicaste esta actividad. Aquí verás las solicitudes para aceptar o rechazar.
            </div>
          )}
          {usuario && !esMia && solicitada && (
            <div role="status" className="nota nota--verde">
              Solicitud enviada. Te avisaremos cuando quien organiza responda.
            </div>
          )}
          {usuario && !esMia && !solicitada && !uniendose && (
            <button className="boton boton--naranja boton--bloque" onClick={() => setUniendose(true)}>
              Solicitar unirse
            </button>
          )}
          {usuario && !esMia && !solicitada && uniendose && (
            <form onSubmit={enviar} className="formulario-corto">
              <label htmlFor="mensaje">Mensaje para quien organiza</label>
              <textarea
                id="mensaje"
                rows={4}
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                placeholder="Cuéntale qué puedes aportar…"
              />
              <button type="submit" className="boton boton--naranja boton--bloque">Enviar solicitud</button>
              <button type="button" className="boton boton--texto" onClick={() => setUniendose(false)}>Cancelar</button>
            </form>
          )}

          <button className="boton boton--contorno boton--bloque" onClick={onGuardar} aria-pressed={guardada}>
            {guardada ? 'Guardado ✓' : 'Guardar en favoritos'}
          </button>
        </aside>
      </div>
    </main>
  );
}

function Dato({ etiqueta, valor }) {
  return (
    <div className="dato">
      <span className="etiqueta-dato">{etiqueta}</span>
      <span className="dato__valor">{valor}</span>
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
