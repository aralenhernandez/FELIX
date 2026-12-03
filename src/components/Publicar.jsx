import { useState } from 'react';
import Icono, { ICONOS } from './Icono.jsx';
import { categorias } from '../data/categorias.js';
import { hoyISO } from '../utils.js';

const rolVacio = () => ({ perfil: '', carrera: '', lugares: 1, tarea: '' });

// Formulario para que un estudiante verificado publique su evento o proyecto.
export default function Publicar({ usuario, onPublicar }) {
  const [titulo, setTitulo] = useState('');
  const [cat, setCat] = useState(categorias[0].id);
  const [tipo, setTipo] = useState('Proyecto');
  const [campus, setCampus] = useState('CU');
  const [fecha, setFecha] = useState('');
  const [desc, setDesc] = useState('');
  const [roles, setRoles] = useState([rolVacio()]);
  const [error, setError] = useState('');

  const cambiarRol = (i, campo, valor) =>
    setRoles((prev) => prev.map((r, k) => (k === i ? { ...r, [campo]: valor } : r)));

  const enviar = (e) => {
    e.preventDefault();
    const rolesValidos = roles
      .filter((r) => r.perfil.trim())
      .map((r) => ({
        perfil: r.perfil.trim(),
        carrera: r.carrera.trim() || 'Cualquier carrera',
        lugares: Math.max(1, Number(r.lugares) || 1),
        tarea: r.tarea.trim(),
      }));
    if (!titulo.trim() || !desc.trim()) return setError('Escribe un título y una descripción para publicar.');
    if (rolesValidos.length === 0) return setError('Agrega al menos un perfil que necesitas.');
    onPublicar({
      id: Date.now(),
      autor: usuario.correo,
      cat,
      type: tipo,
      title: titulo.trim(),
      fac: 'Tu facultad',
      campus,
      fechaISO: fecha || null,
      spots: rolesValidos.reduce((t, r) => t + r.lugares, 0),
      desc: desc.trim(),
      steps: [],
      org: `${usuario.nombre} · Estudiante verificado`,
      place: 'Por definir',
      when: 'Por definir',
      roles: rolesValidos,
      integrantes: [{ nombre: usuario.nombre, carrera: usuario.carrera }],
    });
  };

  return (
    <main className="contenedor contenedor--medio">
      <form className="panel panel--formulario" onSubmit={enviar}>
        <h1 className="titulo-2">Publica tu evento o proyecto</h1>
        <p className="texto-cuerpo">Aparecerá como tarjeta en el catálogo. Solo estudiantes verificados verán tus datos.</p>

        <div className="campo">
          <label htmlFor="titulo">Título</label>
          <input id="titulo" value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ej. Equipo para feria de ciencias" />
        </div>

        <div className="fila-campos">
          <div className="campo">
            <label htmlFor="cat">Categoría</label>
            <select id="cat" value={cat} onChange={(e) => setCat(e.target.value)}>
              {categorias.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="campo">
            <label htmlFor="tipo">Tipo</label>
            <select id="tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
              <option>Proyecto</option>
              <option>Evento</option>
              <option>Concurso</option>
            </select>
          </div>
          <div className="campo">
            <label htmlFor="campus">Campus</label>
            <select id="campus" value={campus} onChange={(e) => setCampus(e.target.value)}>
              <option value="CU">CU</option>
              <option value="CU2">CU2 (Valsequillo)</option>
              <option value="Centro">Centro</option>
              <option value="En línea">En línea</option>
            </select>
          </div>
          <div className="campo">
            <label htmlFor="fecha">Fecha</label>
            <input id="fecha" type="date" min={hoyISO()} value={fecha} onChange={(e) => setFecha(e.target.value)} />
          </div>
        </div>

        <div className="campo">
          <label htmlFor="desc">¿De qué se trata?</label>
          <textarea id="desc" rows={4} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Describe la actividad, para qué es y qué falta para completarla…" />
        </div>

        <fieldset className="perfiles">
          <legend>Perfiles que necesitas</legend>
          {roles.map((r, i) => (
            <div key={i} className="perfil-editor">
              <div className="fila-campos">
                <div className="campo">
                  <label htmlFor={`perfil-${i}`}>Perfil</label>
                  <input id={`perfil-${i}`} value={r.perfil} onChange={(e) => cambiarRol(i, 'perfil', e.target.value)} placeholder="Ej. Diseño gráfico" />
                </div>
                <div className="campo">
                  <label htmlFor={`carrera-${i}`}>Carrera</label>
                  <input id={`carrera-${i}`} value={r.carrera} onChange={(e) => cambiarRol(i, 'carrera', e.target.value)} placeholder="Ej. Lic. en Diseño Gráfico" />
                </div>
                <div className="campo campo--chico">
                  <label htmlFor={`lugares-${i}`}>Lugares</label>
                  <input id={`lugares-${i}`} type="number" min="1" value={r.lugares} onChange={(e) => cambiarRol(i, 'lugares', e.target.value)} />
                </div>
              </div>
              <div className="campo">
                <label htmlFor={`tarea-${i}`}>¿Qué hará esta persona?</label>
                <input id={`tarea-${i}`} value={r.tarea} onChange={(e) => cambiarRol(i, 'tarea', e.target.value)} placeholder="Ej. Diseñará los carteles y el logotipo" />
              </div>
              {roles.length > 1 && (
                <button type="button" className="boton boton--texto" onClick={() => setRoles((p) => p.filter((_, k) => k !== i))}>
                  <Icono trazo={ICONOS.quitar} tamano={16} /> Quitar perfil
                </button>
              )}
            </div>
          ))}
          <button type="button" className="boton boton--contorno" onClick={() => setRoles((p) => [...p, rolVacio()])}>
            <Icono trazo={ICONOS.mas} tamano={16} /> Agregar otro perfil
          </button>
        </fieldset>

        {error && <p role="alert" className="nota nota--roja">{error}</p>}
        <button type="submit" className="boton boton--naranja boton--grande boton--bloque">Publicar</button>
      </form>
    </main>
  );
}
