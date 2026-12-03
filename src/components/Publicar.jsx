import { useState } from 'react';
import Icono, { ICONOS } from './Icono.jsx';
import ErrorCampo, { propsError } from './ErrorCampo.jsx';
import TarjetaActividad from './TarjetaActividad.jsx';
import { categorias } from '../data/categorias.js';
import { CUALQUIER_CARRERA, carreras, facultadDe } from '../data/carreras.js';
import { CAMPUS, TIPOS } from '../almacen.js';
import { DIAS, FRANJAS, diaDeFecha, hoyISO } from '../utils.js';
import {
  EN_LINEA, LIMITES, crearActividad, fechaMaxima, formularioVacio, idDeCampo, rolVacio, validarPublicacion, vistaPrevia,
} from '../publicacion.js';

const NOMBRE_CAMPUS = { CU: 'CU', CU2: 'CU2 (Valsequillo)', Centro: 'Centro', [EN_LINEA]: 'En línea' };

const alternarEn = (lista, valor) => (lista.includes(valor) ? lista.filter((x) => x !== valor) : [...lista, valor]);

// Formulario para que un estudiante verificado publique su evento o proyecto.
export default function Publicar({ usuario, onPublicar }) {
  const [datos, setDatos] = useState(formularioVacio);
  const [errores, setErrores] = useState({});
  const hoy = hoyISO();
  const enLinea = datos.campus === EN_LINEA;

  const quitarError = (...campos) =>
    setErrores((prev) => {
      if (!campos.some((c) => prev[c])) return prev;
      const siguiente = { ...prev };
      campos.forEach((c) => delete siguiente[c]);
      return siguiente;
    });

  const cambiar = (campo, valor) => {
    setDatos((prev) => ({ ...prev, [campo]: valor }));
    quitarError(campo);
  };

  // Al elegir la fecha, si aún no hay días marcados, se marca el día en que cae.
  const cambiarFecha = (valor) => {
    setDatos((prev) => {
      const valida = /^\d{4}-\d{2}-\d{2}$/.test(valor);
      return { ...prev, fecha: valor, dias: valida && prev.dias.length === 0 ? [diaDeFecha(valor)] : prev.dias };
    });
    quitarError('fecha', 'dias');
  };

  const cambiarRol = (i, campo, valor) => {
    setDatos((prev) => ({ ...prev, roles: prev.roles.map((r, k) => (k === i ? { ...r, [campo]: valor } : r)) }));
    quitarError(`${campo}-${i}`);
  };

  // Al quitar un perfil cambian los índices; se limpian los errores de perfiles para no dejarlos en otro renglón.
  const quitarRol = (i) => {
    setDatos((prev) => ({ ...prev, roles: prev.roles.filter((_, k) => k !== i) }));
    setErrores((prev) => Object.fromEntries(Object.entries(prev).filter(([c]) => !/^(perfil|lugares)-\d+$/.test(c))));
  };

  const agregarRol = () => {
    setDatos((prev) => ({ ...prev, roles: [...prev.roles, rolVacio()] }));
    const nuevo = datos.roles.length;
    requestAnimationFrame(() => document.getElementById(`pub-perfil-${nuevo}`)?.focus());
  };

  const enviar = (e) => {
    e.preventDefault();
    const encontrados = validarPublicacion(datos, hoy);
    setErrores(encontrados);
    const primero = Object.keys(encontrados)[0];
    if (primero) {
      requestAnimationFrame(() => document.getElementById(idDeCampo(primero))?.focus());
      return;
    }
    onPublicar(crearActividad(datos, usuario));
  };

  return (
    <main className="contenedor publicar">
      <form className="panel panel--formulario publicar__formulario" onSubmit={enviar} noValidate>
        <h1 className="titulo-2">Publica tu evento o proyecto</h1>
        <p className="texto-cuerpo">
          Aparecerá en el catálogo con la facultad de tu perfil ({facultadDe(usuario.carrera)}). Quién organiza y el lugar exacto
          solo los ven estudiantes con sesión.
        </p>

        <div className="campo">
          <label htmlFor="pub-titulo">Título</label>
          <input
            id="pub-titulo"
            value={datos.titulo}
            maxLength={LIMITES.titulo}
            onChange={(e) => cambiar('titulo', e.target.value)}
            placeholder="Ej. Equipo para la feria de ciencias"
            {...propsError(errores, 'titulo')}
          />
          <ErrorCampo errores={errores} campo="titulo" />
        </div>

        <div className="campo">
          <label htmlFor="pub-desc">De qué se trata</label>
          <textarea
            id="pub-desc"
            rows={4}
            value={datos.desc}
            maxLength={LIMITES.desc}
            onChange={(e) => cambiar('desc', e.target.value)}
            placeholder="Para qué es la actividad y qué falta para completarla"
            {...propsError(errores, 'desc')}
          />
          <ErrorCampo errores={errores} campo="desc" />
        </div>

        <div className="fila-campos">
          <div className="campo">
            <label htmlFor="pub-cat">Categoría</label>
            <select id="pub-cat" value={datos.cat} onChange={(e) => cambiar('cat', e.target.value)}>
              {categorias.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="campo">
            <label htmlFor="pub-tipo">Tipo</label>
            <select id="pub-tipo" value={datos.tipo} onChange={(e) => cambiar('tipo', e.target.value)}>
              {TIPOS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <fieldset className="publicar__grupo">
          <legend>Cuándo</legend>
          <div className="campo campo--fecha">
            <label htmlFor="pub-fecha">Fecha de la primera reunión</label>
            <input
              id="pub-fecha"
              type="date"
              min={hoy}
              max={fechaMaxima(hoy)}
              value={datos.fecha}
              onChange={(e) => cambiarFecha(e.target.value)}
              {...propsError(errores, 'fecha')}
            />
            <ErrorCampo errores={errores} campo="fecha" />
          </div>

          <fieldset className="grupo-opciones" {...propsError(errores, 'dias', false)}>
            <legend>Días en que se reúnen</legend>
            <div className="opciones-cuadricula">
              {DIAS.map((d) => (
                <label key={d.id} className="casilla">
                  <input
                    id={`pub-dia-${d.id}`}
                    type="checkbox"
                    checked={datos.dias.includes(d.id)}
                    onChange={() => cambiar('dias', alternarEn(datos.dias, d.id))}
                  />
                  <span>{d.nombre}</span>
                </label>
              ))}
            </div>
            <ErrorCampo errores={errores} campo="dias" />
          </fieldset>

          <fieldset className="grupo-opciones" {...propsError(errores, 'franja', false)}>
            <legend>Horario</legend>
            <div className="opciones-cuadricula">
              {FRANJAS.map((f) => (
                <label key={f.id} className="casilla">
                  <input
                    id={`pub-franja-${f.id}`}
                    type="radio"
                    name="pub-franja"
                    value={f.id}
                    checked={datos.franja === f.id}
                    onChange={() => cambiar('franja', f.id)}
                  />
                  <span>{f.nombre} <span className="texto-pequeno">({f.horas})</span></span>
                </label>
              ))}
            </div>
            <ErrorCampo errores={errores} campo="franja" />
          </fieldset>
        </fieldset>

        <fieldset className="publicar__grupo">
          <legend>Dónde</legend>
          <div className="fila-campos">
            <div className="campo campo--chico-medio">
              <label htmlFor="pub-campus">Campus</label>
              <select id="pub-campus" value={datos.campus} onChange={(e) => cambiar('campus', e.target.value)}>
                {CAMPUS.map((c) => <option key={c} value={c}>{NOMBRE_CAMPUS[c]}</option>)}
              </select>
            </div>
            <div className="campo campo--ancho">
              <label htmlFor="pub-lugar">{enLinea ? 'Plataforma' : 'Lugar'}</label>
              <input
                id="pub-lugar"
                value={datos.lugar}
                maxLength={LIMITES.lugar}
                onChange={(e) => cambiar('lugar', e.target.value)}
                placeholder={enLinea ? 'Ej. Videollamada por Meet' : 'Ej. Edificio CCO1, salón 204'}
                {...propsError(errores, 'lugar')}
              />
              <ErrorCampo errores={errores} campo="lugar" />
            </div>
          </div>
          {!enLinea && (
            <label className="casilla">
              <input type="checkbox" checked={datos.aDistancia} onChange={(e) => cambiar('aDistancia', e.target.checked)} />
              <span>Se puede trabajar en línea</span>
            </label>
          )}
        </fieldset>

        <fieldset className="perfiles">
          <legend>Perfiles que necesitas</legend>
          {datos.roles.map((r, i) => (
            <div key={i} className="perfil-editor" role="group" aria-label={`Perfil ${i + 1}`}>
              <div className="fila-campos">
                <div className="campo">
                  <label htmlFor={`pub-perfil-${i}`}>Perfil</label>
                  <input
                    id={`pub-perfil-${i}`}
                    value={r.perfil}
                    maxLength={LIMITES.perfil}
                    onChange={(e) => cambiarRol(i, 'perfil', e.target.value)}
                    placeholder="Ej. Diseño gráfico"
                    {...propsError(errores, `perfil-${i}`)}
                  />
                  <ErrorCampo errores={errores} campo={`perfil-${i}`} />
                </div>
                <div className="campo">
                  <label htmlFor={`pub-carrera-${i}`}>Carrera</label>
                  <select id={`pub-carrera-${i}`} value={r.carrera} onChange={(e) => cambiarRol(i, 'carrera', e.target.value)}>
                    <option value={CUALQUIER_CARRERA}>{CUALQUIER_CARRERA}</option>
                    {carreras.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="campo campo--chico">
                  <label htmlFor={`pub-lugares-${i}`}>Lugares</label>
                  <input
                    id={`pub-lugares-${i}`}
                    type="number"
                    inputMode="numeric"
                    min="1"
                    max={LIMITES.lugares}
                    value={r.lugares}
                    onChange={(e) => cambiarRol(i, 'lugares', e.target.value)}
                    {...propsError(errores, `lugares-${i}`)}
                  />
                  <ErrorCampo errores={errores} campo={`lugares-${i}`} />
                </div>
              </div>
              <div className="campo">
                <label htmlFor={`pub-tarea-${i}`}>Qué hará esta persona (opcional)</label>
                <input
                  id={`pub-tarea-${i}`}
                  value={r.tarea}
                  maxLength={LIMITES.tarea}
                  onChange={(e) => cambiarRol(i, 'tarea', e.target.value)}
                  placeholder="Ej. Diseñará los carteles y el logotipo"
                />
              </div>
              {datos.roles.length > 1 && (
                <button type="button" className="boton boton--texto" onClick={() => quitarRol(i)}>
                  <Icono trazo={ICONOS.quitar} tamano={16} /> Quitar este perfil
                </button>
              )}
            </div>
          ))}
          {datos.roles.length < LIMITES.roles ? (
            <button type="button" className="boton boton--contorno" onClick={agregarRol}>
              <Icono trazo={ICONOS.mas} tamano={16} /> Agregar otro perfil
            </button>
          ) : (
            <p className="texto-pequeno">Puedes buscar hasta {LIMITES.roles} perfiles distintos.</p>
          )}
        </fieldset>

        <button type="submit" className="boton boton--naranja boton--grande boton--bloque">Publicar</button>
      </form>

      <aside className="publicar__vista" aria-labelledby="titulo-vista-previa">
        <h2 id="titulo-vista-previa" className="titulo-4">Así se verá en el catálogo</h2>
        <div aria-hidden="true">
          <TarjetaActividad actividad={vistaPrevia(datos, usuario)} vistaPrevia />
        </div>
      </aside>
    </main>
  );
}
