import { useState } from 'react';
import CamposPerfil from './CamposPerfil.jsx';
import PreferenciasPerfil from './PreferenciasPerfil.jsx';
import { facultadDe } from '../data/carreras.js';
import { enfocarPrimerError, limpiarPerfil, validarDatosPerfil, validarPreferencias } from '../perfil.js';

// Muestra el perfil del estudiante y permite editarlo con los mismos campos del registro.
export default function Perfil({ usuario, onGuardar }) {
  const [datos, setDatos] = useState({ ...usuario, semestre: String(usuario.semestre ?? '') });
  const [errores, setErrores] = useState({});

  const cambiar = (campo, valor) => {
    setDatos((d) => ({ ...d, [campo]: valor }));
    if (errores[campo]) setErrores(({ [campo]: _, ...resto }) => resto);
  };

  const guardar = (e) => {
    e.preventDefault();
    const encontrados = { ...validarDatosPerfil(datos), ...validarPreferencias(datos) };
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return enfocarPrimerError(encontrados);
    onGuardar({ ...usuario, ...limpiarPerfil(datos) });
  };

  const facultad = facultadDe(usuario.carrera);

  return (
    <main className="contenedor contenedor--medio">
      <form className="panel panel--formulario" onSubmit={guardar} noValidate>
        <h1 className="titulo-2">Mi perfil</h1>
        <p className="texto-cuerpo perfil__correo">
          {usuario.correo} · Correo verificado{facultad ? ` · Facultad de ${facultad}` : ''}
        </p>
        <CamposPerfil datos={datos} errores={errores} onCambio={cambiar} />
        <PreferenciasPerfil datos={datos} errores={errores} onCambio={cambiar} />
        <button type="submit" className="boton boton--naranja boton--grande boton--bloque">Guardar cambios</button>
      </form>
    </main>
  );
}
