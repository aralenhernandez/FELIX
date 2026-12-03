import { navegar, volverA } from '../ruta.js';

// Enlace interno. Con un clic normal navega dentro de la aplicación y registra de qué página se vino;
// con Ctrl, Cmd, Shift o el botón central conserva el comportamiento del navegador (abrir en otra pestaña).
// Con `regresar`, si la página de destino es la anterior en el historial, retrocede en lugar de apilar otra.
export default function Enlace({ a, regresar = false, children, ...resto }) {
  const alHacerClic = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (regresar) volverA(a);
    else navegar(a);
  };
  return (
    <a {...resto} href={`#${a}`} onClick={alHacerClic}>
      {children}
    </a>
  );
}
