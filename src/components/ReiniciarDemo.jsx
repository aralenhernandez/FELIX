import { useState } from 'react';

// Botón discreto del pie de página para empezar limpio en la exposición.
// Pide confirmación en el mismo lugar para que no se borre nada por un clic accidental.
export default function ReiniciarDemo({ onReiniciar }) {
  const [confirmando, setConfirmando] = useState(false);

  if (!confirmando) {
    return (
      <button type="button" className="pie__boton" onClick={() => setConfirmando(true)}>
        Reiniciar demostración
      </button>
    );
  }

  return (
    <span className="pie__confirmar" role="group" aria-label="Confirmar reinicio">
      <span>Se borrarán la sesión, lo publicado, lo guardado y las solicitudes de este navegador.</span>
      <button type="button" className="pie__boton" onClick={onReiniciar}>Sí, reiniciar</button>
      <button type="button" className="pie__boton" onClick={() => setConfirmando(false)} autoFocus>Cancelar</button>
    </span>
  );
}
