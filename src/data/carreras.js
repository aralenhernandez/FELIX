// Lista de EJEMPLO para el prototipo: no es el catálogo oficial de carreras de la BUAP.
// Cada carrera indica la facultad a la que pertenece, para que al publicar la facultad salga del perfil.
export const CUALQUIER_CARRERA = 'Cualquier carrera';

const listaCarreras = [
  { nombre: 'Lic. en Ciencias de la Computación', facultad: 'Ciencias de la Computación' },
  { nombre: 'Ing. en Ciencias de la Computación', facultad: 'Ciencias de la Computación' },
  { nombre: 'Ing. en Tecnologías de la Información', facultad: 'Ciencias de la Computación' },
  { nombre: 'Lic. en Diseño Gráfico', facultad: 'Arquitectura' },
  { nombre: 'Lic. en Arquitectura', facultad: 'Arquitectura' },
  { nombre: 'Lic. en Administración de Empresas', facultad: 'Administración' },
  { nombre: 'Lic. en Contaduría Pública', facultad: 'Contaduría Pública' },
  { nombre: 'Lic. en Derecho', facultad: 'Derecho y Ciencias Sociales' },
  { nombre: 'Lic. en Ciencias de la Comunicación', facultad: 'Ciencias de la Comunicación' },
  { nombre: 'Lic. en Psicología', facultad: 'Psicología' },
  { nombre: 'Lic. en Medicina', facultad: 'Medicina' },
  { nombre: 'Ing. Civil', facultad: 'Ingeniería' },
  { nombre: 'Ing. Mecatrónica', facultad: 'Ciencias de la Electrónica' },
  { nombre: 'Ing. Ambiental', facultad: 'Ingeniería Química' },
  { nombre: 'Lic. en Biología', facultad: 'Ciencias Biológicas' },
  { nombre: 'Lic. en Actuaría', facultad: 'Ciencias Físico Matemáticas' },
  { nombre: 'Ing. en Electrónica', facultad: 'Ciencias de la Electrónica' },
  { nombre: 'Lic. en Música', facultad: 'Artes' },
  { nombre: 'Lic. en Cultura Física', facultad: 'Cultura Física' },
  { nombre: 'Lic. en Gastronomía', facultad: 'Administración' },
  { nombre: 'Lic. en Lingüística y Literatura Hispánica', facultad: 'Filosofía y Letras' },
];

// Nombres en orden alfabético, listos para un <select>.
export const carreras = listaCarreras
  .map((c) => c.nombre)
  .sort((a, b) => a.localeCompare(b, 'es'));

// Nombre de la carrera sin el grado, para usarlo dentro de una frase: "Lic. en Diseño Gráfico" da "Diseño Gráfico".
export const carreraCorta = (carrera) =>
  carrera.replace(/^Lic\. en /, '').replace(/^Ing\. en /, 'Ingeniería en ').replace(/^Ing\. /, 'Ingeniería ');

export const facultadDe = (carrera) =>
  listaCarreras.find((c) => c.nombre === carrera)?.facultad ?? '';
