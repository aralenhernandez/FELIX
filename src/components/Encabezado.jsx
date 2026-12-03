import { useEffect, useRef, useState } from 'react';
import Enlace from './Enlace.jsx';
import { iniciales } from '../utils.js';
import { navegar } from '../ruta.js';

const SECCIONES = [
  { a: '/', ruta: 'inicio', texto: 'Explorar' },
  { a: '/publicar', ruta: 'publicar', texto: 'Publicar' },
  { a: '/mis', ruta: 'mis', texto: 'Mis actividades' },
];

export default function Encabezado({ usuario, rutaActual, onEntrar, onCerrarSesion }) {
  return (
    <header className="encabezado">
      <div className="contenedor encabezado__fila">
        <Enlace a="/" className="logo" aria-label="FENIX, ir al inicio">
          <svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34">
            <rect width="34" height="34" rx="10" fill="#FF5A1F" />
            <path d="M17 6c1 4 6 6 6 12a6 6 0 01-12 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-7 2-11z" fill="#0E1B3D" />
          </svg>
          <span>FENIX</span>
        </Enlace>

        <nav aria-label="Principal" className="nav">
          {SECCIONES.map((s) => (
            <Enlace key={s.a} a={s.a} className="nav__enlace" aria-current={rutaActual === s.ruta ? 'page' : undefined}>
              {s.texto}
            </Enlace>
          ))}
          {usuario ? (
            <MenuUsuario usuario={usuario} onPerfil={() => navegar('/perfil')} onCerrarSesion={onCerrarSesion} />
          ) : (
            <button type="button" className="boton boton--oscuro" onClick={onEntrar}>Entrar con cuenta BUAP</button>
          )}
        </nav>
      </div>
    </header>
  );
}

// Menú desplegable del usuario. Se cierra con Esc, al hacer clic fuera o al elegir una opción.
function MenuUsuario({ usuario, onPerfil, onCerrarSesion }) {
  const [abierto, setAbierto] = useState(false);
  const contenedor = useRef(null);
  const boton = useRef(null);

  useEffect(() => {
    if (!abierto) return undefined;
    const alClicFuera = (e) => {
      if (!contenedor.current?.contains(e.target)) setAbierto(false);
    };
    const alTecla = (e) => {
      if (e.key === 'Escape') {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    document.addEventListener('mousedown', alClicFuera);
    document.addEventListener('keydown', alTecla);
    return () => {
      document.removeEventListener('mousedown', alClicFuera);
      document.removeEventListener('keydown', alTecla);
    };
  }, [abierto]);

  const elegir = (accion) => {
    setAbierto(false);
    accion();
  };

  return (
    <div className="menu-usuario" ref={contenedor}>
      <button
        ref={boton}
        type="button"
        className="insignia-usuario"
        aria-expanded={abierto}
        aria-controls="menu-usuario-opciones"
        onClick={() => setAbierto((v) => !v)}
      >
        <span aria-hidden="true" className="avatar avatar--verde">{iniciales(usuario.nombre)}</span>
        <span className="insignia-usuario__nombre">{usuario.nombre}</span>
        <span className="insignia-usuario__estado">Verificado</span>
      </button>
      {abierto && (
        <ul id="menu-usuario-opciones" className="menu-usuario__opciones">
          <li><button type="button" onClick={() => elegir(onPerfil)}>Mi perfil</button></li>
          <li><button type="button" onClick={() => elegir(onCerrarSesion)}>Cerrar sesión</button></li>
        </ul>
      )}
    </div>
  );
}
