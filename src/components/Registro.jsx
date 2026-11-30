import { useState } from 'react';
import Icono from './Icono.jsx';
import { categorias } from '../data/categorias.js';
import { esCorreoBUAP } from '../utils.js';

// Registro en dos pasos: 1) correo institucional, 2) intereses.
// Es simulado: no se envía ningún dato.
export default function Registro({ onTerminar, onCancelar }) {
  const [paso, setPaso] = useState(1);
  const [correo, setCorreo] = useState('');
  const [error, setError] = useState(false);
  const [intereses, setIntereses] = useState([]);

  const continuar = (e) => {
    e.preventDefault();
    if (!esCorreoBUAP(correo)) {
      setError(true);
      return;
    }
    setError(false);
    setPaso(2);
    window.scrollTo(0, 0);
  };

  const alternar = (id) =>
    setIntereses((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  if (paso === 1) {
    return (
      <main className="contenedor contenedor--angosto">
        <form className="panel panel--formulario" onSubmit={continuar} noValidate>
          <p className="etiqueta-paso">Paso 1 de 2</p>
          <h1 className="titulo-2">Entra con tu cuenta BUAP</h1>
          <p className="texto-cuerpo">
            Solo usamos tu correo institucional para confirmar que eres estudiante. Nadie verá tu matrícula ni tu teléfono.
          </p>
          <div className="campo">
            <label htmlFor="correo">Correo institucional</label>
            <input
              id="correo"
              type="email"
              autoComplete="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="nombre.apellido@alumno.buap.mx"
              aria-invalid={error}
              aria-describedby={error ? 'error-correo' : undefined}
            />
          </div>
          {error && (
            <p id="error-correo" role="alert" className="nota nota--roja">
              Usa un correo que termine en @alumno.buap.mx o @alm.buap.mx.
            </p>
          )}
          <button type="submit" className="boton boton--naranja boton--grande boton--bloque">Continuar</button>
          <button type="button" className="boton boton--texto" onClick={onCancelar}>Seguir explorando sin cuenta</button>
          <p className="texto-pequeno">Prototipo: el inicio de sesión es simulado y no se envía ningún dato.</p>
        </form>
      </main>
    );
  }

  return (
    <main className="contenedor contenedor--angosto">
      <div className="panel panel--formulario">
        <p className="etiqueta-paso">Paso 2 de 2</p>
        <h1 className="titulo-2">¿Qué te interesa?</h1>
        <p className="texto-cuerpo">
          Elige una o varias. Con esto te mostramos primero lo que tienes en común con otros estudiantes.
        </p>
        <div role="group" aria-label="Intereses" className="chips">
          {categorias.map((c) => {
            const activo = intereses.includes(c.id);
            return (
              <button
                key={c.id}
                className="chip"
                aria-pressed={activo}
                onClick={() => alternar(c.id)}
                style={activo ? { background: c.bg, color: c.fg, borderColor: c.bg } : undefined}
              >
                <Icono trazo={c.icon} />
                {c.name}
              </button>
            );
          })}
        </div>
        <button className="boton boton--naranja boton--grande boton--bloque" onClick={() => onTerminar(correo, intereses)}>
          Listo, entrar
        </button>
      </div>
    </main>
  );
}
