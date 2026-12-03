import { useState } from 'react';
import Encabezado from './components/Encabezado.jsx';
import Aviso from './components/Aviso.jsx';
import Portada from './components/Portada.jsx';
import Catalogo from './components/Catalogo.jsx';
import DetalleActividad from './components/DetalleActividad.jsx';
import Registro from './components/Registro.jsx';
import Publicar from './components/Publicar.jsx';
import MisActividades from './components/MisActividades.jsx';
import { actividadesIniciales } from './data/actividades.js';
import { nombreDesdeCorreo } from './utils.js';
import { FILTROS_VACIOS } from './filtros.js';

// Pantallas: 'inicio' | 'detalle' | 'registro' | 'publicar' | 'mis'
export default function App() {
  const [pantalla, setPantalla] = useState('inicio');
  const [actividades, setActividades] = useState(actividadesIniciales);
  const [usuario, setUsuario] = useState(null); // { nombre, correo, intereses }
  const [busqueda, setBusqueda] = useState('');
  // Los filtros viven aquí para que sigan igual al volver del detalle al catálogo.
  const [filtros, setFiltros] = useState(FILTROS_VACIOS);
  const [seleccionada, setSeleccionada] = useState(null);
  const [destino, setDestino] = useState(null); // a dónde volver después de registrarse
  const [guardadas, setGuardadas] = useState([]);
  const [solicitadas, setSolicitadas] = useState([]);
  const [aviso, setAviso] = useState('');

  const ir = (nueva) => {
    setPantalla(nueva);
    setAviso('');
    window.scrollTo(0, 0);
  };

  const pedirCuenta = (siguiente) => {
    if (usuario) return ir(siguiente);
    setDestino(siguiente);
    ir('registro');
  };

  const abrir = (id) => {
    setSeleccionada(id);
    ir('detalle');
  };

  const alternarGuardado = (id) => {
    if (!usuario) {
      setSeleccionada(id);
      return pedirCuenta('detalle');
    }
    const ya = guardadas.includes(id);
    setGuardadas((prev) => (ya ? prev.filter((x) => x !== id) : [...prev, id]));
    setAviso(ya ? 'Quitado de tus guardados.' : 'Guardado en Mis actividades.');
  };

  const terminarRegistro = (correo, intereses) => {
    setUsuario({ nombre: nombreDesdeCorreo(correo), correo, intereses });
    setPantalla(destino || 'inicio');
    setDestino(null);
    setAviso('Identidad verificada. Ya puedes ver los detalles e integrarte.');
    window.scrollTo(0, 0);
  };

  const publicar = (nueva) => {
    setActividades((prev) => [nueva, ...prev]);
    setSeleccionada(nueva.id);
    setPantalla('detalle');
    setAviso('Tu actividad ya aparece en el catálogo.');
    window.scrollTo(0, 0);
  };

  const actividad = actividades.find((a) => a.id === seleccionada) ?? actividades[0];

  return (
    <div className="app">
      <Encabezado
        usuario={usuario}
        onInicio={() => ir('inicio')}
        onPublicar={() => pedirCuenta('publicar')}
        onMisActividades={() => pedirCuenta('mis')}
        onEntrar={() => pedirCuenta(pantalla === 'detalle' ? 'detalle' : 'inicio')}
      />
      <Aviso texto={aviso} onCerrar={() => setAviso('')} />

      {pantalla === 'inicio' && (
        <main>
          <Portada busqueda={busqueda} onBuscar={setBusqueda} />
          <Catalogo
            actividades={actividades}
            busqueda={busqueda}
            filtros={filtros}
            usuario={usuario}
            guardadas={guardadas}
            onFiltrar={setFiltros}
            onAbrir={abrir}
            onGuardar={alternarGuardado}
            onLimpiarBusqueda={() => setBusqueda('')}
            onPublicar={() => pedirCuenta('publicar')}
          />
        </main>
      )}

      {pantalla === 'detalle' && (
        <DetalleActividad
          key={actividad.id}
          actividad={actividad}
          usuario={usuario}
          guardada={guardadas.includes(actividad.id)}
          solicitada={solicitadas.includes(actividad.id)}
          onVolver={() => ir('inicio')}
          onEntrar={() => pedirCuenta('detalle')}
          onGuardar={() => alternarGuardado(actividad.id)}
          onSolicitar={() => {
            setSolicitadas((prev) => [...prev, actividad.id]);
            setAviso('Solicitud enviada a quien organiza.');
          }}
        />
      )}

      {pantalla === 'registro' && (
        <Registro
          onTerminar={terminarRegistro}
          onCancelar={() => ir(destino === 'detalle' ? 'detalle' : 'inicio')}
        />
      )}

      {pantalla === 'publicar' && usuario && <Publicar usuario={usuario} onPublicar={publicar} />}

      {pantalla === 'mis' && (
        <MisActividades
          actividades={actividades}
          guardadas={guardadas}
          solicitadas={solicitadas}
          onAbrir={abrir}
          onExplorar={() => ir('inicio')}
        />
      )}

      <footer className="pie">
        <div className="contenedor pie__fila">
          <span>FENIX · Prototipo · Equipo 7, Facultad de Ciencias de la Computación, BUAP</span>
          <span>Las actividades mostradas son ejemplos</span>
        </div>
      </footer>
    </div>
  );
}
