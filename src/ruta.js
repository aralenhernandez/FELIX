import { useEffect, useState } from 'react';

// Rutas con hash (#/actividad/3). No se usa react-router: estas funciones bastan para el prototipo.
//
// Cada entrada del historial que crea la aplicación guarda en history.state la ruta de la que se vino.
// Con eso, al terminar o cancelar el registro se puede regresar con history.back() en lugar de
// apilar otra copia de la misma página, y el botón Atrás del navegador sigue un orden natural.

const EVENTO_RUTA = 'fenix:ruta';
const ID_VALIDO = /^[1-9]\d{0,14}$/;

const rutaActualTexto = () => window.location.hash.replace(/^#/, '') || '/';

// Convierte el texto del hash en una ruta conocida. Todo lo que no coincide es "no-encontrada".
export function leerRuta(texto = rutaActualTexto()) {
  const [camino = '/', consulta = ''] = texto.split('?');
  const partes = camino.split('/').filter(Boolean);
  const params = new URLSearchParams(consulta);
  const ruta = (nombre, extra = {}) => ({ nombre, camino: `/${partes.join('/')}`, ...extra });

  if (partes.length === 0) return ruta('inicio');
  if (partes.length === 2 && partes[0] === 'actividad') {
    return ID_VALIDO.test(partes[1]) ? ruta('detalle', { id: Number(partes[1]) }) : ruta('no-encontrada');
  }
  if (partes.length === 1) {
    if (partes[0] === 'registro') return ruta('registro', { volver: destinoSeguro(params.get('volver')) });
    if (['publicar', 'mis', 'perfil', 'acerca'].includes(partes[0])) return ruta(partes[0]);
  }
  return ruta('no-encontrada');
}

// Solo se acepta como destino una ruta interna que exista y que no sea el propio registro.
export function destinoSeguro(destino) {
  if (typeof destino !== 'string' || !destino.startsWith('/')) return '/';
  const ruta = leerRuta(destino);
  return ['registro', 'no-encontrada'].includes(ruta.nombre) ? '/' : ruta.camino;
}

export const rutaRegistro = (volver) => `/registro?volver=${encodeURIComponent(destinoSeguro(volver))}`;

export function navegar(camino, { reemplazar = false } = {}) {
  const url = `#${camino}`;
  if (reemplazar) {
    window.history.replaceState(window.history.state, '', url);
  } else {
    window.history.pushState({ anterior: leerRuta().camino }, '', url);
  }
  window.dispatchEvent(new CustomEvent(EVENTO_RUTA));
}

// Regresa a `camino`: si es la página anterior en el historial, retrocede; si no, la sustituye.
export function volverA(camino) {
  if (window.history.state?.anterior === camino) {
    window.history.back();
  } else {
    navegar(camino, { reemplazar: true });
  }
}

// Devuelve la ruta actual y si se llegó con Atrás o Adelante del navegador (porHistorial).
export function useRuta() {
  const [estado, setEstado] = useState(() => ({ texto: rutaActualTexto(), porHistorial: false }));

  useEffect(() => {
    const actualizar = (porHistorial) => () =>
      setEstado((prev) => {
        const texto = rutaActualTexto();
        return prev.texto === texto ? prev : { texto, porHistorial };
      });
    const alNavegar = actualizar(false);
    const alHistorial = actualizar(true);
    window.addEventListener(EVENTO_RUTA, alNavegar);
    window.addEventListener('popstate', alHistorial);
    window.addEventListener('hashchange', alHistorial);
    return () => {
      window.removeEventListener(EVENTO_RUTA, alNavegar);
      window.removeEventListener('popstate', alHistorial);
      window.removeEventListener('hashchange', alHistorial);
    };
  }, []);

  return { ...leerRuta(estado.texto), texto: estado.texto, porHistorial: estado.porHistorial };
}
