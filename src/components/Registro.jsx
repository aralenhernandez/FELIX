import { useEffect, useRef, useState } from 'react';
import CamposPerfil from './CamposPerfil.jsx';
import PreferenciasPerfil from './PreferenciasPerfil.jsx';
import { esCorreoBUAP, nombreDesdeCorreo } from '../utils.js';
import { enfocarPrimerError, limpiarPerfil, perfilVacio, validarDatosPerfil, validarPreferencias } from '../perfil.js';

const TOTAL_PASOS = 3;

// Registro en tres pasos: 1) correo institucional, 2) perfil, 3) disponibilidad e intereses.
// Es simulado: no se envía ningún dato. Lo escrito se conserva al regresar de un paso a otro.
export default function Registro({ onTerminar, onCancelar }) {
  const [paso, setPaso] = useState(1);
  const [correo, setCorreo] = useState('');
  const [errorCorreo, setErrorCorreo] = useState(false);
  const [datos, setDatos] = useState(perfilVacio());
  const [errores, setErrores] = useState({});
  const titulo = useRef(null);
  const primerRender = useRef(true);

  // Al cambiar de paso, el foco va al título para que el lector de pantalla anuncie el nuevo paso.
  useEffect(() => {
    if (primerRender.current) {
      primerRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    titulo.current?.focus();
  }, [paso]);

  const cambiar = (campo, valor) => {
    setDatos((d) => ({ ...d, [campo]: valor }));
    if (errores[campo]) setErrores(({ [campo]: _, ...resto }) => resto);
  };

  const irAlPaso = (n) => {
    setErrores({});
    setPaso(n);
  };

  const continuarCorreo = (e) => {
    e.preventDefault();
    if (!esCorreoBUAP(correo)) {
      setErrorCorreo(true);
      requestAnimationFrame(() => document.getElementById('correo')?.focus());
      return;
    }
    setErrorCorreo(false);
    // El nombre se prellena desde el correo, salvo que el estudiante ya lo haya cambiado.
    const sugerido = nombreDesdeCorreo(correo);
    setDatos((d) => (d.nombre.trim() === '' || d.nombreSugerido === d.nombre ? { ...d, nombre: sugerido, nombreSugerido: sugerido } : d));
    irAlPaso(2);
  };

  const continuarPerfil = (e) => {
    e.preventDefault();
    const encontrados = validarDatosPerfil(datos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return enfocarPrimerError(encontrados);
    irAlPaso(3);
  };

  const terminar = (e) => {
    e.preventDefault();
    const encontrados = validarPreferencias(datos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return enfocarPrimerError(encontrados);
    onTerminar({ correo: correo.trim().toLowerCase(), ...limpiarPerfil(datos) });
  };

  const encabezado = (texto) => (
    <>
      <p className="etiqueta-paso">Paso {paso} de {TOTAL_PASOS}</p>
      <h1 className="titulo-2" ref={titulo} tabIndex={-1}>{texto}</h1>
    </>
  );

  if (paso === 1) {
    return (
      <main className="contenedor contenedor--angosto">
        <form className="panel panel--formulario" onSubmit={continuarCorreo} noValidate>
          {encabezado('Entra con tu cuenta BUAP')}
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
              aria-invalid={errorCorreo}
              aria-describedby={errorCorreo ? 'error-correo' : undefined}
            />
            {errorCorreo && (
              <p id="error-correo" role="alert" className="error-campo">
                Usa un correo que termine en @alumno.buap.mx o @alm.buap.mx.
              </p>
            )}
          </div>
          <button type="submit" className="boton boton--naranja boton--grande boton--bloque">Continuar</button>
          <button type="button" className="boton boton--texto" onClick={onCancelar}>Seguir explorando sin cuenta</button>
          <p className="texto-pequeno">Prototipo: el inicio de sesión es simulado y no se envía ningún dato.</p>
        </form>
      </main>
    );
  }

  if (paso === 2) {
    return (
      <main className="contenedor contenedor--angosto">
        <form className="panel panel--formulario" onSubmit={continuarPerfil} noValidate>
          {encabezado('Tu perfil')}
          <p className="texto-cuerpo">Esto es lo que verá quien organiza una actividad cuando le pidas unirte.</p>
          <CamposPerfil datos={datos} errores={errores} onCambio={cambiar} />
          <div className="acciones-paso">
            <button type="button" className="boton boton--contorno" onClick={() => irAlPaso(1)}>Regresar</button>
            <button type="submit" className="boton boton--naranja">Continuar</button>
          </div>
        </form>
      </main>
    );
  }

  return (
    <main className="contenedor contenedor--medio">
      <form className="panel panel--formulario" onSubmit={terminar} noValidate>
        {encabezado('Horario e intereses')}
        <p className="texto-cuerpo">Puedes cambiarlos después desde Mi perfil.</p>
        <PreferenciasPerfil datos={datos} errores={errores} onCambio={cambiar} />
        <div className="acciones-paso">
          <button type="button" className="boton boton--contorno" onClick={() => irAlPaso(2)}>Regresar</button>
          <button type="submit" className="boton boton--naranja">Listo, entrar</button>
        </div>
      </form>
    </main>
  );
}
