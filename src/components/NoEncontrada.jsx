import Enlace from './Enlace.jsx';

// Se muestra cuando la dirección no corresponde a ninguna pantalla o la actividad no existe.
export default function NoEncontrada({ titulo, texto }) {
  return (
    <main className="contenedor contenedor--angosto no-encontrada">
      <h1 className="titulo-2" tabIndex={-1}>{titulo}</h1>
      <p className="texto-cuerpo">{texto}</p>
      <Enlace a="/" className="boton boton--oscuro">Ir al catálogo</Enlace>
    </main>
  );
}
