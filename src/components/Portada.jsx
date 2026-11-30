// Sección superior con el titular y el buscador.
export default function Portada({ busqueda, onBuscar }) {
  return (
    <section className="portada">
      <div className="contenedor portada__contenido">
        <p className="etiqueta-seccion">Comunidad estudiantil BUAP</p>
        <h1 className="portada__titulo">
          Encuentra con quién <span className="acento">crear.</span>
        </h1>
        <p className="portada__texto">
          Eventos, proyectos y concursos de todas las facultades. Explora libremente; regístrate con tu correo
          institucional para ver los detalles e integrarte.
        </p>
        <form className="buscador" role="search" onSubmit={(e) => { e.preventDefault(); document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' }); }}>
          <div className="buscador__campo">
            <label htmlFor="busqueda">¿Qué buscas?</label>
            <input
              id="busqueda"
              type="search"
              value={busqueda}
              onChange={(e) => onBuscar(e.target.value)}
              placeholder="Busca por actividad, área o carrera: diseño, contaduría…"
            />
          </div>
          <button type="submit" className="boton boton--naranja boton--grande">Buscar</button>
        </form>
      </div>
    </section>
  );
}
