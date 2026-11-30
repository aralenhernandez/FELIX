// Ícono de trazo. `trazo` es el atributo "d" de un <path> en una cuadrícula de 24×24.
export default function Icono({ trazo, tamano = 18, grosor = 2, relleno = 'none', className, style }) {
  return (
    <svg
      aria-hidden="true"
      width={tamano}
      height={tamano}
      viewBox="0 0 24 24"
      fill={relleno}
      stroke="currentColor"
      strokeWidth={grosor}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
    >
      <path d={trazo} />
    </svg>
  );
}

export const ICONOS = {
  corazon: 'M12 21s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 6-8 11-8 11z',
  candado: 'M6 11h12v9H6zM8 11V8a4 4 0 018 0v3',
  buscar: 'M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5',
  mas: 'M12 5v14M5 12h14',
  quitar: 'M6 6l12 12M18 6L6 18',
};
