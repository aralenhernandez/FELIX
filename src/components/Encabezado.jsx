import { iniciales } from '../utils.js';

export default function Encabezado({ usuario, onInicio, onPublicar, onMisActividades, onEntrar }) {
  return (
    <header className="encabezado">
      <div className="contenedor encabezado__fila">
        <button className="logo" onClick={onInicio} aria-label="FENIX, ir al inicio">
          <svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34">
            <rect width="34" height="34" rx="10" fill="#FF5A1F" />
            <path d="M17 6c1 4 6 6 6 12a6 6 0 01-12 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-7 2-11z" fill="#0E1B3D" />
          </svg>
          <span>FENIX</span>
        </button>

        <nav aria-label="Principal" className="nav">
          <button className="nav__enlace" onClick={onInicio}>Explorar</button>
          <button className="nav__enlace" onClick={onPublicar}>Publicar</button>
          <button className="nav__enlace" onClick={onMisActividades}>Mis actividades</button>
          {usuario ? (
            <div className="insignia-usuario">
              <span aria-hidden="true" className="avatar avatar--verde">{iniciales(usuario.nombre)}</span>
              <span>{usuario.nombre} · Verificado</span>
            </div>
          ) : (
            <button className="boton boton--oscuro" onClick={onEntrar}>Entrar con cuenta BUAP</button>
          )}
        </nav>
      </div>
    </header>
  );
}
