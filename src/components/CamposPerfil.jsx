import { useState } from 'react';
import { carreras } from '../data/carreras.js';
import { CAMPUS_PERFIL, MAX_HABILIDADES, MAX_NOMBRE, SEMESTRES, agregarHabilidades } from '../perfil.js';
import ErrorCampo, { propsError } from './ErrorCampo.jsx';

// Nombre, carrera, semestre, campus y habilidades. Se usa en el registro y en la página de perfil.
export default function CamposPerfil({ datos, errores, onCambio }) {
  return (
    <>
      <div className="campo">
        <label htmlFor="perfil-nombre">Nombre para mostrar</label>
        <input
          id="perfil-nombre"
          value={datos.nombre}
          maxLength={MAX_NOMBRE}
          autoComplete="nickname"
          onChange={(e) => onCambio('nombre', e.target.value)}
          {...propsError(errores, 'nombre')}
        />
        <ErrorCampo errores={errores} campo="nombre" />
      </div>

      <div className="fila-campos">
        <div className="campo campo--ancho">
          <label htmlFor="perfil-carrera">Carrera</label>
          <select
            id="perfil-carrera"
            value={datos.carrera}
            onChange={(e) => onCambio('carrera', e.target.value)}
            {...propsError(errores, 'carrera')}
          >
            <option value="">Elige tu carrera</option>
            {carreras.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <ErrorCampo errores={errores} campo="carrera" />
        </div>

        <div className="campo campo--chico">
          <label htmlFor="perfil-semestre">Semestre</label>
          <select
            id="perfil-semestre"
            value={datos.semestre}
            onChange={(e) => onCambio('semestre', e.target.value)}
            {...propsError(errores, 'semestre')}
          >
            <option value="">Elige</option>
            {SEMESTRES.map((n) => <option key={n} value={n}>{n}.º</option>)}
          </select>
          <ErrorCampo errores={errores} campo="semestre" />
        </div>
      </div>

      <fieldset className="grupo-opciones" {...propsError(errores, 'campus', false)}>
        <legend>Campus principal</legend>
        <div className="grupo-opciones__fila">
          {CAMPUS_PERFIL.map((c) => (
            <label key={c} className="casilla">
              <input
                id={`perfil-campus-${c}`}
                type="radio"
                name="perfil-campus"
                value={c}
                checked={datos.campus === c}
                onChange={() => onCambio('campus', c)}
              />
              <span>{c}</span>
            </label>
          ))}
        </div>
        <ErrorCampo errores={errores} campo="campus" />
      </fieldset>

      <CampoHabilidades habilidades={datos.habilidades} onCambio={(lista) => onCambio('habilidades', lista)} />
    </>
  );
}

// Las habilidades se escriben separadas por coma y se muestran como etiquetas que se pueden quitar.
function CampoHabilidades({ habilidades, onCambio }) {
  const [texto, setTexto] = useState('');
  const lleno = habilidades.length >= MAX_HABILIDADES;

  const confirmar = () => {
    if (!texto.trim()) return;
    onCambio(agregarHabilidades(habilidades, texto));
    setTexto('');
  };

  const alEscribir = (valor) => {
    // Al escribir una coma se confirma lo que va antes de ella.
    if (valor.includes(',')) {
      const partes = valor.split(',');
      const resto = partes.pop();
      onCambio(agregarHabilidades(habilidades, partes.join(',')));
      setTexto(resto.trimStart());
    } else {
      setTexto(valor);
    }
  };

  return (
    <div className="campo">
      <label htmlFor="perfil-habilidades">Habilidades (opcional)</label>
      <p id="ayuda-habilidades" className="texto-pequeno">
        Sepáralas con coma. Por ejemplo: Figma, redacción, Arduino. Máximo {MAX_HABILIDADES}.
      </p>
      <input
        id="perfil-habilidades"
        value={texto}
        disabled={lleno}
        aria-describedby="ayuda-habilidades"
        onChange={(e) => alEscribir(e.target.value)}
        onBlur={confirmar}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            confirmar();
          }
        }}
      />
      {habilidades.length > 0 && (
        <ul className="etiquetas" aria-label="Habilidades agregadas">
          {habilidades.map((h) => (
            <li key={h} className="etiqueta">
              <span>{h}</span>
              <button
                type="button"
                className="etiqueta__quitar"
                aria-label={`Quitar ${h}`}
                onClick={() => onCambio(habilidades.filter((x) => x !== h))}
              >
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
