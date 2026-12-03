import Icono from './Icono.jsx';
import ErrorCampo from './ErrorCampo.jsx';
import { categorias } from '../data/categorias.js';
import { DIAS, FRANJAS } from '../utils.js';
import { claveHorario } from '../horario.js';

const alternarEn = (lista, valor) => (lista.includes(valor) ? lista.filter((x) => x !== valor) : [...lista, valor]);

// Disponibilidad (días por franjas) e intereses. Se usa en el registro y en la página de perfil.
export default function PreferenciasPerfil({ datos, errores, onCambio }) {
  return (
    <>
      <fieldset className="grupo-opciones" aria-describedby={errores?.disponibilidad ? 'ayuda-disponibilidad error-disponibilidad' : 'ayuda-disponibilidad'}>
        <legend>¿Cuándo puedes reunirte?</legend>
        <p id="ayuda-disponibilidad" className="texto-pequeno">
          Mañana de 7 a 12 h, tarde de 12 a 17 h y noche de 17 a 21 h. Con esto marcamos las actividades que coinciden con tu horario.
        </p>
        <div className="disponibilidad">
          {DIAS.map((dia) => (
            <div key={dia.id} className="disponibilidad__dia" role="group" aria-labelledby={`dia-${dia.id}`}>
              <span id={`dia-${dia.id}`} className="disponibilidad__nombre">{dia.nombre}</span>
              {FRANJAS.map((franja) => {
                const clave = claveHorario(dia.id, franja.id);
                return (
                  <label key={franja.id} className="celda-horario">
                    <input
                      id={`disp-${clave}`}
                      type="checkbox"
                      className="celda-horario__casilla"
                      checked={datos.disponibilidad.includes(clave)}
                      onChange={() => onCambio('disponibilidad', alternarEn(datos.disponibilidad, clave))}
                    />
                    <span className="celda-horario__texto">{franja.nombre}</span>
                  </label>
                );
              })}
            </div>
          ))}
        </div>
        <ErrorCampo errores={errores} campo="disponibilidad" />
      </fieldset>

      <fieldset className="grupo-opciones" aria-describedby={errores?.intereses ? 'ayuda-intereses error-intereses' : 'ayuda-intereses'}>
        <legend>¿Qué te interesa?</legend>
        <p id="ayuda-intereses" className="texto-pequeno">Elige una o varias áreas.</p>
        <div className="chips">
          {categorias.map((c) => {
            const activo = datos.intereses.includes(c.id);
            return (
              <button
                key={c.id}
                id={`interes-${c.id}`}
                type="button"
                className="chip"
                aria-pressed={activo}
                onClick={() => onCambio('intereses', alternarEn(datos.intereses, c.id))}
              >
                <Icono trazo={c.icon} />
                {c.name}
              </button>
            );
          })}
        </div>
        <ErrorCampo errores={errores} campo="intereses" />
      </fieldset>
    </>
  );
}
