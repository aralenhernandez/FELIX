import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Encabezado from './components/Encabezado.jsx';
import Aviso from './components/Aviso.jsx';
import Portada from './components/Portada.jsx';
import Catalogo from './components/Catalogo.jsx';
import DetalleActividad from './components/DetalleActividad.jsx';
import Registro from './components/Registro.jsx';
import Publicar from './components/Publicar.jsx';
import MisActividades from './components/MisActividades.jsx';
import Perfil from './components/Perfil.jsx';
import NoEncontrada from './components/NoEncontrada.jsx';
import ReiniciarDemo from './components/ReiniciarDemo.jsx';
import { actividadesIniciales } from './data/actividades.js';
import { FILTROS_VACIOS } from './filtros.js';
import { navegar, rutaRegistro, useRuta, volverA } from './ruta.js';
import { borrarEstado, cargarEstado, guardarEstado } from './almacen.js';
import { DEMORA_ACEPTACION_MS, aceptarEnActividad, crearSolicitud, solicitudesDeEjemplo } from './solicitudes.js';

const RUTAS_CON_SESION = ['publicar', 'mis', 'perfil'];

const TITULOS = {
  inicio: 'Actividades abiertas',
  registro: 'Entrar con tu cuenta BUAP',
  publicar: 'Publicar una actividad',
  mis: 'Mis actividades',
  perfil: 'Mi perfil',
  'no-encontrada': 'Página no encontrada',
};

export default function App() {
  const ruta = useRuta();
  const [inicial] = useState(cargarEstado);

  // { correo, nombre, carrera, semestre, campus, habilidades, disponibilidad, intereses }
  const [usuario, setUsuario] = useState(inicial.usuario);
  const [publicadas, setPublicadas] = useState(inicial.publicadas);
  const [guardadas, setGuardadas] = useState(inicial.guardadas);
  const [solicitudes, setSolicitudes] = useState(inicial.solicitudes);
  // La búsqueda y los filtros viven aquí para que sigan igual al volver del detalle al catálogo.
  const [busqueda, setBusqueda] = useState('');
  const [filtros, setFiltros] = useState(FILTROS_VACIOS);
  // Cada aviso pertenece a una ruta y deja de mostrarse al cambiar de página.
  const [aviso, setAviso] = useState(null);

  // Las actividades de ejemplo no se guardan: sus lugares e integrantes se ajustan aquí con las
  // solicitudes aceptadas. Las publicadas ya guardan el cambio al aceptar.
  const actividades = useMemo(() => {
    const aceptadas = solicitudes.filter((s) => s.estado === 'aceptada');
    const ejemplos = actividadesIniciales.map((a) =>
      aceptadas.filter((s) => s.actividadId === a.id).reduce((act, s) => aceptarEnActividad(act, s) ?? act, a),
    );
    return [...publicadas, ...ejemplos];
  }, [publicadas, solicitudes]);
  const avisar = (texto, camino = ruta.camino) => setAviso({ texto, camino });

  useEffect(() => {
    guardarEstado({ usuario, publicadas, guardadas, solicitudes });
  }, [usuario, publicadas, guardadas, solicitudes]);

  // Sin sesión, las páginas personales mandan al registro y después regresan a donde se quería ir.
  // Con sesión, el registro regresa a su destino. Al terminar el registro, la propia función de
  // terminar se encarga de regresar; por eso se marca y se omite aquí.
  const terminandoRegistro = useRef(false);
  const requiereSesion = RUTAS_CON_SESION.includes(ruta.nombre);
  useEffect(() => {
    if (ruta.nombre !== 'registro') terminandoRegistro.current = false;
    if (requiereSesion && !usuario) {
      navegar(rutaRegistro(ruta.camino), { reemplazar: true });
    } else if (ruta.nombre === 'registro' && usuario && !terminandoRegistro.current) {
      navegar(ruta.volver, { reemplazar: true });
    }
  }, [ruta.nombre, ruta.camino, ruta.volver, requiereSesion, usuario]);

  useDesplazamientoYFoco(ruta);

  const actividad = ruta.nombre === 'detalle' ? actividades.find((a) => a.id === ruta.id) : null;
  useEffect(() => {
    let titulo = TITULOS[ruta.nombre] ?? TITULOS['no-encontrada'];
    if (ruta.nombre === 'detalle') titulo = actividad ? actividad.title : 'Actividad no encontrada';
    document.title = `${titulo} · FÉNIX`;
  }, [actividad, ruta.nombre]);

  const pedirRegistro = () => navegar(rutaRegistro(ruta.camino));

  const alternarGuardado = (id) => {
    if (!usuario) return pedirRegistro();
    const ya = guardadas.includes(id);
    setGuardadas((prev) => (ya ? prev.filter((x) => x !== id) : [...prev, id]));
    avisar(ya ? 'Quitado de tus guardados.' : 'Guardado en Mis actividades.');
  };

  const terminarRegistro = (perfil) => {
    terminandoRegistro.current = true;
    setUsuario(perfil);
    avisar('Correo verificado. Ya puedes ver los detalles completos y pedir unirte.', ruta.volver);
    volverA(ruta.volver);
  };

  const guardarPerfil = (perfil) => {
    setUsuario(perfil);
    avisar('Guardamos los cambios de tu perfil.');
    window.scrollTo(0, 0);
  };

  // Al cerrar sesión se olvidan los datos personales; las actividades publicadas siguen en el catálogo.
  const cerrarSesion = () => {
    navegar('/');
    setUsuario(null);
    setGuardadas([]);
    setSolicitudes((prev) => prev.filter((s) => s.solicitante.correo !== usuario?.correo));
    setFiltros((f) => ({ ...f, compatibles: false }));
    avisar('Cerraste sesión.', '/');
  };

  // La página del formulario se sustituye por la de la actividad: así Atrás no regresa a un formulario vacío.
  const publicar = (nueva) => {
    setPublicadas((prev) => [nueva, ...prev]);
    setSolicitudes((prev) => [...prev, ...solicitudesDeEjemplo(nueva, usuario.carrera)]);
    const camino = `/actividad/${nueva.id}`;
    navegar(camino, { reemplazar: true });
    avisar('Tu actividad ya aparece en el catálogo. Te llegaron dos solicitudes de ejemplo para que pruebes aceptar y rechazar.', camino);
  };

  const solicitar = (actividadSolicitada, { rol, mensaje }) => {
    const ya = solicitudes.some((s) => s.actividadId === actividadSolicitada.id && s.solicitante.correo === usuario.correo);
    if (ya) return;
    setSolicitudes((prev) => [...prev, crearSolicitud({ actividad: actividadSolicitada, usuario, rol, mensaje })]);
    avisar('Solicitud enviada a quien organiza.');
  };

  // Solo quien publicó la actividad puede responder sus solicitudes.
  const responderSolicitud = (id, estado) => {
    const solicitud = solicitudes.find((s) => s.id === id && s.estado === 'pendiente');
    const propia = solicitud && publicadas.find((a) => a.id === solicitud.actividadId && a.autor === usuario?.correo);
    if (!propia) return;
    if (estado === 'aceptada') {
      const actualizada = aceptarEnActividad(propia, solicitud);
      if (!actualizada) return avisar(`El perfil ${solicitud.rol} ya está completo.`);
      setPublicadas((prev) => prev.map((a) => (a.id === propia.id ? actualizada : a)));
      // Los nombres pueden terminar en punto ("Valeria M."), así que el nombre no cierra la frase.
      avisar(`${solicitud.solicitante.nombre} ya forma parte del equipo y aparece en Integrantes actuales.`);
    } else {
      avisar(`Solicitud de ${solicitud.solicitante.nombre} rechazada.`);
    }
    setSolicitudes((prev) => prev.map((s) => (s.id === id ? { ...s, estado } : s)));
  };

  // Simulación para la demo: las solicitudes que envía el usuario pasan solas a "aceptada"
  // DEMORA_ACEPTACION_MS después de enviarse. Se calcula desde la fecha de envío, así que también
  // se cumple si el usuario cambia de página o recarga.
  const rutaVisible = useRef(ruta.camino);
  rutaVisible.current = ruta.camino;
  useEffect(() => {
    if (!usuario) return undefined;
    const temporizadores = solicitudes
      .filter((s) => s.estado === 'pendiente' && s.solicitante.correo === usuario.correo)
      .map((s) => {
        const espera = Math.max(0, DEMORA_ACEPTACION_MS - (Date.now() - Date.parse(s.fecha)));
        return setTimeout(() => {
          setSolicitudes((prev) => prev.map((x) => (x.id === s.id && x.estado === 'pendiente' ? { ...x, estado: 'aceptada' } : x)));
          setPublicadas((prev) => prev.map((a) => (a.id === s.actividadId ? aceptarEnActividad(a, s) ?? a : a)));
          const titulo = actividades.find((a) => a.id === s.actividadId)?.title;
          setAviso({ texto: titulo ? `Te aceptaron en «${titulo}».` : 'Te aceptaron en una actividad.', camino: rutaVisible.current });
        }, espera);
      });
    return () => temporizadores.forEach(clearTimeout);
  }, [solicitudes, usuario, actividades]);

  const reiniciar = () => {
    borrarEstado();
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    window.location.reload();
  };

  const esperandoRedireccion = (requiereSesion && !usuario) || (ruta.nombre === 'registro' && usuario);

  return (
    <div className="app">
      <Encabezado usuario={usuario} rutaActual={ruta.nombre} onEntrar={pedirRegistro} onCerrarSesion={cerrarSesion} />
      <Aviso texto={aviso?.camino === ruta.camino ? aviso.texto : ''} onCerrar={() => setAviso(null)} />

      {!esperandoRedireccion && (
        <Pantalla
          ruta={ruta}
          actividad={actividad}
          actividades={actividades}
          usuario={usuario}
          busqueda={busqueda}
          filtros={filtros}
          guardadas={guardadas}
          solicitudes={solicitudes}
          onBuscar={setBusqueda}
          onFiltrar={setFiltros}
          onGuardar={alternarGuardado}
          onPedirRegistro={pedirRegistro}
          onSolicitar={solicitar}
          onAceptar={(id) => responderSolicitud(id, 'aceptada')}
          onRechazar={(id) => responderSolicitud(id, 'rechazada')}
          onTerminarRegistro={terminarRegistro}
          onGuardarPerfil={guardarPerfil}
          onPublicar={publicar}
        />
      )}

      <footer className="pie">
        <div className="contenedor pie__fila">
          <span>FENIX · Prototipo · Equipo 7, Facultad de Ciencias de la Computación, BUAP</span>
          <span>Las actividades mostradas son ejemplos</span>
          <ReiniciarDemo onReiniciar={reiniciar} />
        </div>
      </footer>
    </div>
  );
}

function Pantalla({
  ruta, actividad, actividades, usuario, busqueda, filtros, guardadas, solicitudes,
  onBuscar, onFiltrar, onGuardar, onPedirRegistro, onSolicitar, onAceptar, onRechazar,
  onTerminarRegistro, onGuardarPerfil, onPublicar,
}) {
  switch (ruta.nombre) {
    case 'inicio':
      return (
        <main>
          <Portada busqueda={busqueda} onBuscar={onBuscar} />
          <Catalogo
            actividades={actividades}
            busqueda={busqueda}
            filtros={filtros}
            usuario={usuario}
            guardadas={guardadas}
            onFiltrar={onFiltrar}
            onGuardar={onGuardar}
            onLimpiarBusqueda={() => onBuscar('')}
            onPublicar={() => navegar('/publicar')}
          />
        </main>
      );
    case 'detalle':
      if (!actividad) {
        return (
          <NoEncontrada
            titulo="No encontramos esa actividad"
            texto="Puede que el enlace esté incompleto o que la actividad ya no esté publicada en este navegador."
          />
        );
      }
      return (
        <DetalleActividad
          key={actividad.id}
          actividad={actividad}
          usuario={usuario}
          guardada={guardadas.includes(actividad.id)}
          solicitudPropia={usuario ? solicitudes.find((s) => s.actividadId === actividad.id && s.solicitante.correo === usuario.correo) : undefined}
          solicitudesRecibidas={solicitudes.filter((s) => s.actividadId === actividad.id)}
          onEntrar={onPedirRegistro}
          onGuardar={() => onGuardar(actividad.id)}
          onSolicitar={(datos) => onSolicitar(actividad, datos)}
          onAceptar={onAceptar}
          onRechazar={onRechazar}
        />
      );
    case 'registro':
      return <Registro onTerminar={onTerminarRegistro} onCancelar={() => volverA(ruta.volver)} />;
    case 'publicar':
      return <Publicar usuario={usuario} onPublicar={onPublicar} />;
    case 'perfil':
      return <Perfil key={usuario.correo} usuario={usuario} onGuardar={onGuardarPerfil} />;
    case 'mis':
      return (
        <MisActividades actividades={actividades} usuario={usuario} guardadas={guardadas} solicitudes={solicitudes} />
      );
    default:
      return (
        <NoEncontrada
          titulo="No encontramos esta página"
          texto="Revisa la dirección o vuelve al catálogo para ver las actividades abiertas."
        />
      );
  }
}

// Al cambiar de página: si se llegó con Atrás o Adelante, se recupera la posición en que se dejó;
// si no, se empieza arriba. Después el foco pasa al título de la página para que el lector de
// pantalla la anuncie; al volver del detalle al catálogo, el foco regresa al enlace de esa actividad.
function useDesplazamientoYFoco(ruta) {
  const posiciones = useRef(new Map());
  const clave = useRef(ruta.texto);
  const anterior = useRef(null);

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    const alDesplazar = () => posiciones.current.set(clave.current, window.scrollY);
    window.addEventListener('scroll', alDesplazar, { passive: true });
    return () => window.removeEventListener('scroll', alDesplazar);
  }, []);

  useLayoutEffect(() => {
    const primeraVez = anterior.current === null;
    const previa = anterior.current;
    anterior.current = ruta;
    clave.current = ruta.texto;
    if (primeraVez) return;

    // 'instant' evita la animación de scroll-behavior: smooth al cambiar de página.
    const destinoY = ruta.porHistorial ? posiciones.current.get(ruta.texto) ?? 0 : 0;
    window.scrollTo({ top: destinoY, left: 0, behavior: 'instant' });

    const enlacePrevio = previa?.nombre === 'detalle' ? document.querySelector(`main a[href="#/actividad/${previa.id}"]`) : null;
    const destino = enlacePrevio ?? document.querySelector('main h1');
    if (!destino) return;
    if (destino.tagName === 'H1' && !destino.hasAttribute('tabindex')) destino.setAttribute('tabindex', '-1');
    destino.focus({ preventScroll: true });
  }, [ruta.texto]);
}
