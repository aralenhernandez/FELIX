export default function Aviso({ texto, onCerrar }) {
  if (!texto) return null;
  return (
    <div role="status" className="aviso">
      <div className="contenedor aviso__fila">
        <span>{texto}</span>
        <button className="aviso__cerrar" onClick={onCerrar} aria-label="Cerrar aviso">×</button>
      </div>
    </div>
  );
}
