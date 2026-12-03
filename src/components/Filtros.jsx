import { useState } from 'react';
import { GRUPOS_FILTRO } from '../filtros.js';
import { tieneDisponibilidad } from '../horario.js';

// Panel de filtros. En escritorio es una columna fija; en pantallas angostas se pliega
// detrás del botón "Filtros (n)" para no empujar las actividades fuera de la vista.
export default function Filtros({ filtros, onCambiar, activos, totalResultados, usuario }) {
  const [abierto, setAbierto] = useState(false);

  const alternar = (grupo, valor) => {
    const seleccion = filtros[grupo];
    onCambiar({
      ...filtros,
      [grupo]: seleccion.includes(valor) ? seleccion.filter((v) => v !== valor) : [...seleccion, valor],
    });
  };

  return (
    <div className={`filtros${abierto ? ' filtros--abierto' : ''}`}>
      <button
        type="button"
        className="boton boton--contorno filtros__alternar"
        aria-expanded={abierto}
        aria-controls="panel-filtros"
        onClick={() => setAbierto((v) => !v)}
      >
        Filtros ({activos})
      </button>

      <div id="panel-filtros" className="filtros__panel">
        <h2 className="filtros__titulo">Filtrar actividades</h2>

        {tieneDisponibilidad(usuario) && (
          <label className="casilla casilla--interruptor">
            <input
              type="checkbox"
              role="switch"
              checked={filtros.compatibles}
              onChange={(e) => onCambiar({ ...filtros, compatibles: e.target.checked })}
            />
            <span>Solo compatibles con mi horario</span>
          </label>
        )}

        {GRUPOS_FILTRO.map((grupo) => (
          <fieldset key={grupo.id} className="filtros__grupo">
            <legend>{grupo.titulo}</legend>
            <div className="filtros__opciones">
              {grupo.opciones.map((op) => (
                <label key={op.valor} className="casilla">
                  <input
                    type="checkbox"
                    checked={filtros[grupo.id].includes(op.valor)}
                    onChange={() => alternar(grupo.id, op.valor)}
                  />
                  <span>{op.etiqueta}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}

        <button type="button" className="boton boton--oscuro boton--bloque filtros__ver" onClick={() => setAbierto(false)}>
          Ver {totalResultados === 1 ? '1 actividad' : `${totalResultados} actividades`}
        </button>
      </div>
    </div>
  );
}
