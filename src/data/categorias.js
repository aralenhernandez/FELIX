// Categorías del catálogo: color de fondo, color de texto e ícono (trazo SVG de 24×24).
export const categorias = [
  {
    "id": "tec",
    "name": "Tecnología",
    "bg": "#2B4BFF",
    "fg": "#FFFFFF",
    "icon": "M8 6l-6 6 6 6M16 6l6 6-6 6"
  },
  {
    "id": "dis",
    "name": "Diseño",
    "bg": "#FF5A1F",
    "fg": "#0E1B3D",
    "icon": "M3 21l3.5-1L20 6.5 17.5 4 4 17.5 3 21zM14 7l3 3"
  },
  {
    "id": "neg",
    "name": "Negocios",
    "bg": "#FFC53D",
    "fg": "#0E1B3D",
    "icon": "M4 20V10M10 20V4M16 20v-7M22 20H2"
  },
  {
    "id": "cie",
    "name": "Ciencia",
    "bg": "#0B7A5E",
    "fg": "#FFFFFF",
    "icon": "M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"
  },
  {
    "id": "art",
    "name": "Arte y cultura",
    "bg": "#B5177F",
    "fg": "#FFFFFF",
    "icon": "M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z"
  },
  {
    "id": "dep",
    "name": "Deporte",
    "bg": "#14294B",
    "fg": "#FFFFFF",
    "icon": "M12 2a10 10 0 100 20 10 10 0 000-20zM2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20"
  },
  {
    "id": "con",
    "name": "Concursos",
    "bg": "#6A35E8",
    "fg": "#FFFFFF",
    "icon": "M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4zM7 6H4a3 3 0 003 4M17 6h3a3 3 0 01-3 4"
  }
];

export const categoriaDe = (id) => categorias.find((c) => c.id === id) ?? categorias[0];
