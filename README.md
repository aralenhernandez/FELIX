# FENIX · Prototipo web en React

Plataforma de vinculación estudiantil de la BUAP. Equipo 7, Facultad de Ciencias de la Computación.

Los estudiantes exploran un catálogo abierto de eventos, proyectos y concursos; para ver los detalles completos e
integrarse se registran con su correo institucional (`@alumno.buap.mx` o `@alm.buap.mx`).

> Prototipo: las actividades son ejemplos y el registro es simulado. No hay servidor ni base de datos.

## Requisitos

- [Node.js](https://nodejs.org) 18 o superior (instala la versión LTS).
- Visual Studio Code (opcional, recomendado).

## Cómo correrlo

1. Abre esta carpeta en Visual Studio Code (**Archivo > Abrir carpeta**).
2. Abre una terminal (**Terminal > Nueva terminal**).
3. Instala las dependencias (solo la primera vez):

   ```bash
   npm install
   ```

4. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abre en el navegador la dirección que aparece, normalmente <http://localhost:5173>.
   Cada vez que guardes un archivo, la página se actualiza sola.

Para detenerlo, presiona `Ctrl + C` en la terminal.

## Generar la versión final

```bash
npm run build
```

Crea la carpeta `dist/`, que se puede subir tal cual a GitHub Pages, Netlify o Vercel.

## Estructura

```
src/
├── App.jsx                     Pantallas y estado general (usuario, guardadas, solicitudes)
├── index.css                   Estilos y colores (variables al inicio)
├── utils.js                    Funciones de apoyo (validar correo, textos de lugares)
├── data/
│   ├── actividades.js          Actividades de ejemplo del catálogo  ← edita aquí el contenido
│   └── categorias.js           Categorías con su color e ícono
└── components/
    ├── Encabezado.jsx          Barra superior y navegación
    ├── Aviso.jsx               Mensaje de confirmación verde
    ├── Portada.jsx             Titular y buscador
    ├── Catalogo.jsx            Catálogo completo con búsqueda
    ├── TarjetaActividad.jsx    Tarjeta de cada actividad (con "Se busca")
    ├── DetalleActividad.jsx    Detalle, pasos, perfiles y "Solicitar unirse"
    ├── Registro.jsx            Registro en dos pasos (correo e intereses)
    ├── Publicar.jsx            Formulario para publicar, con perfiles por carrera
    ├── MisActividades.jsx      Guardadas, solicitadas y publicadas
    └── Icono.jsx               Íconos de trazo
```

## Flujo del prototipo

1. **Explorar sin cuenta:** el catálogo muestra todas las actividades y qué perfiles buscan.
2. **Vista previa:** el detalle muestra la descripción, los pasos y los perfiles; el organizador, el lugar,
   el horario y los integrantes quedan bloqueados.
3. **Registro:** correo institucional y elección de intereses.
4. **Integrarse:** con sesión se ven los detalles completos, se guarda en favoritos y se solicita unirse.
5. **Publicar:** un estudiante verificado publica su actividad indicando los perfiles, carreras y lugares que necesita.
