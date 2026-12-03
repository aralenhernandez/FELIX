// Actividades de EJEMPLO para el prototipo (no son convocatorias oficiales).
// Para agregar una, copia un objeto y cambia sus datos.
// roles: cada perfil que se busca, con su carrera, lugares y lo que hará esa persona.
// fechaISO: fecha real en formato AAAA-MM-DD. dias: de 'lun' a 'dom'.
// franja: 'manana' (de 7 a 12 h), 'tarde' (de 12 a 17 h) o 'noche' (de 17 a 21 h), según la hora de inicio.
// integrantes: quienes ya forman parte del equipo, con su carrera. La primera persona es quien organiza.
export const actividadesIniciales = [
  {
    "id": 1,
    "cat": "con",
    "type": "Concurso",
    "title": "Hackatón de soluciones para el campus",
    "fac": "Ciencias de la Computación",
    "campus": "CU",
    "fechaISO": "2026-12-10",
    "dias": [
      "mar",
      "jue"
    ],
    "franja": "tarde",
    "spots": 2,
    "desc": "Participaremos en un hackatón de 24 horas organizado en la Facultad de Ciencias de la Computación. Nuestra idea es una aplicación que ayude a ubicar salones, oficinas y servicios dentro de CU, porque muchos estudiantes de nuevo ingreso se pierden en sus primeras semanas. Ya tenemos la parte de programación cubierta; nos falta quien diseñe la experiencia y quien defienda la idea frente al jurado.",
    "steps": [
      "Definir el problema y entrevistar a 5 estudiantes de primer semestre",
      "Diseñar las pantallas principales de la aplicación",
      "Programar una versión funcional durante el hackatón",
      "Presentar la propuesta y el modelo de negocio ante el jurado"
    ],
    "org": "Daniela R. · 7.º semestre, Computación",
    "place": "Facultad de Ciencias de la Computación, CU",
    "when": "Martes y jueves, 16:00 a 18:00",
    "roles": [
      {
        "perfil": "Diseño de interfaz (UX/UI)",
        "carrera": "Lic. en Diseño Gráfico",
        "lugares": 1,
        "tarea": "Diseñarás las pantallas de la app y el recorrido del usuario, desde abrir el mapa hasta llegar al salón."
      },
      {
        "perfil": "Modelo de negocio",
        "carrera": "Lic. en Administración de Empresas",
        "lugares": 1,
        "tarea": "Armarás el modelo de negocio y el pitch de 3 minutos que se presenta al jurado."
      }
    ],
    "integrantes": [
      {
        "nombre": "Daniela R.",
        "carrera": "Ing. en Ciencias de la Computación"
      },
      {
        "nombre": "Iván M.",
        "carrera": "Lic. en Ciencias de la Computación"
      },
      {
        "nombre": "Sofía T.",
        "carrera": "Ing. en Tecnologías de la Información"
      }
    ]
  },
  {
    "id": 2,
    "cat": "tec",
    "type": "Proyecto",
    "title": "App para rutas del transporte universitario",
    "fac": "Ciencias de la Computación",
    "campus": "CU2",
    "fechaISO": "2026-12-07",
    "dias": [
      "lun",
      "mie"
    ],
    "franja": "tarde",
    "spots": 3,
    "desc": "Proyecto integrador de la materia de Ingeniería de Software. Vamos a diseñar una aplicación que muestre en tiempo real los horarios y rutas del transporte universitario entre CU y CU2, ya que en nuestra encuesta el 60.5 % dijo que los horarios y traslados son su mayor problema al trabajar en equipo. Buscamos compañeros de otras carreras para que la solución no se quede solo en lo técnico.",
    "steps": [
      "Encuestar a estudiantes que viajan entre CU y CU2",
      "Mapear rutas, paradas y horarios actuales",
      "Diseñar el prototipo de la aplicación",
      "Probarlo con usuarios y difundir los resultados"
    ],
    "org": "Marco B. · 8.º semestre, Computación",
    "place": "Biblioteca de CU2",
    "when": "Lunes y miércoles, 13:00 a 15:00",
    "roles": [
      {
        "perfil": "Investigación de usuarios",
        "carrera": "Lic. en Psicología",
        "lugares": 1,
        "tarea": "Aplicarás encuestas y entrevistas para entender cómo se trasladan los estudiantes y qué les frustra."
      },
      {
        "perfil": "Diseño gráfico",
        "carrera": "Lic. en Diseño Gráfico",
        "lugares": 1,
        "tarea": "Diseñarás los íconos, el mapa y la identidad visual de la aplicación."
      },
      {
        "perfil": "Difusión en redes",
        "carrera": "Lic. en Ciencias de la Comunicación",
        "lugares": 1,
        "tarea": "Crearás la campaña para invitar a estudiantes a probar la app y comunicar los resultados."
      }
    ],
    "integrantes": [
      {
        "nombre": "Marco B.",
        "carrera": "Ing. en Ciencias de la Computación"
      },
      {
        "nombre": "Lucía P.",
        "carrera": "Lic. en Ciencias de la Computación"
      }
    ]
  },
  {
    "id": 3,
    "cat": "dis",
    "type": "Proyecto",
    "title": "Identidad visual para feria de emprendimiento",
    "fac": "Arquitectura",
    "campus": "CU",
    "fechaISO": "2026-12-11",
    "dias": [
      "vie"
    ],
    "franja": "manana",
    "spots": 2,
    "desc": "Vamos a crear la identidad visual completa de la Feria de Emprendimiento Estudiantil de principios de diciembre: logotipo, carteles, señalética para los stands y un sitio web sencillo con el programa del evento. El diseño ya está avanzado; necesitamos completar el equipo para tener textos claros y la página publicada a tiempo.",
    "steps": [
      "Cerrar el logotipo y la paleta de color",
      "Escribir los textos del programa y de los carteles",
      "Construir y publicar el sitio web del evento",
      "Imprimir la señalética para los stands"
    ],
    "org": "Renata G. · 6.º semestre, Diseño Gráfico",
    "place": "Facultad de Arquitectura, CU",
    "when": "Viernes, 10:00 a 13:00",
    "roles": [
      {
        "perfil": "Redacción de textos",
        "carrera": "Lic. en Lingüística y Literatura Hispánica",
        "lugares": 1,
        "tarea": "Escribirás los textos del sitio, del programa y de los carteles con un tono claro y atractivo."
      },
      {
        "perfil": "Desarrollo web",
        "carrera": "Ing. en Ciencias de la Computación",
        "lugares": 1,
        "tarea": "Construirás el sitio web del evento con el programa, el mapa de stands y el registro de asistentes."
      }
    ],
    "integrantes": [
      {
        "nombre": "Renata G.",
        "carrera": "Lic. en Diseño Gráfico"
      },
      {
        "nombre": "Paulo S.",
        "carrera": "Lic. en Diseño Gráfico"
      },
      {
        "nombre": "Karla V.",
        "carrera": "Lic. en Arquitectura"
      }
    ]
  },
  {
    "id": 4,
    "cat": "neg",
    "type": "Proyecto",
    "title": "Plan de negocio: cafetería sustentable",
    "fac": "Administración",
    "campus": "CU",
    "fechaISO": "2026-12-09",
    "dias": [
      "mie"
    ],
    "franja": "noche",
    "spots": 4,
    "desc": "Proyecto de la materia de Formulación de Proyectos de Inversión. Desarrollaremos el plan de negocio de una cafetería dentro del campus que use insumos de productores locales, vasos reutilizables y reduzca el desperdicio de comida. El plan se presentará en el concurso de emprendimiento de la facultad, así que necesitamos que sea viable en lo financiero, lo ambiental y lo gastronómico.",
    "steps": [
      "Hacer el estudio de mercado con estudiantes y personal",
      "Diseñar el menú y calcular costos por platillo",
      "Medir el impacto ambiental frente a una cafetería tradicional",
      "Armar las proyecciones financieras y la marca"
    ],
    "org": "Andrés C. · 7.º semestre, Administración",
    "place": "Facultad de Administración, CU",
    "when": "Miércoles, 17:00 a 19:00",
    "roles": [
      {
        "perfil": "Impacto ambiental",
        "carrera": "Ing. Ambiental",
        "lugares": 1,
        "tarea": "Calcularás cuántos residuos y emisiones se evitan y propondrás medidas de reciclaje."
      },
      {
        "perfil": "Diseño de marca",
        "carrera": "Lic. en Diseño Gráfico",
        "lugares": 1,
        "tarea": "Crearás el nombre, logotipo y empaques de la cafetería."
      },
      {
        "perfil": "Menú y costos",
        "carrera": "Lic. en Gastronomía",
        "lugares": 1,
        "tarea": "Diseñarás el menú con insumos locales y calcularás el costo de cada platillo."
      },
      {
        "perfil": "Finanzas",
        "carrera": "Lic. en Contaduría Pública",
        "lugares": 1,
        "tarea": "Elaborarás el presupuesto, el punto de equilibrio y las proyecciones a 3 años."
      }
    ],
    "integrantes": [
      {
        "nombre": "Andrés C.",
        "carrera": "Lic. en Administración de Empresas"
      },
      {
        "nombre": "Mónica L.",
        "carrera": "Lic. en Administración de Empresas"
      }
    ]
  },
  {
    "id": 5,
    "cat": "cie",
    "type": "Proyecto",
    "title": "Huerto experimental con sensores",
    "fac": "Ciencias Biológicas",
    "campus": "CU2",
    "fechaISO": "2026-12-05",
    "dias": [
      "sab"
    ],
    "franja": "manana",
    "spots": 2,
    "desc": "Proyecto de investigación en el invernadero del Ecocampus Valsequillo. Comparamos el crecimiento de tres cultivos con distintos niveles de riego, y para eso queremos medir humedad y temperatura de forma automática cada hora. Ya tenemos las plantas y el espacio; nos faltan los sensores y quien interprete los datos al final del semestre.",
    "steps": [
      "Instalar sensores de humedad y temperatura en las camas de cultivo",
      "Registrar datos automáticamente durante 6 semanas",
      "Analizar los resultados y comparar los cultivos",
      "Presentar el reporte en el coloquio de la facultad"
    ],
    "org": "Fernanda O. · 5.º semestre, Biología",
    "place": "Invernadero del Ecocampus Valsequillo (CU2)",
    "when": "Sábados, 9:00 a 12:00",
    "roles": [
      {
        "perfil": "Sensores y electrónica",
        "carrera": "Ing. en Electrónica",
        "lugares": 1,
        "tarea": "Armarás y programarás los sensores con Arduino para que guarden una medición cada hora."
      },
      {
        "perfil": "Análisis de datos",
        "carrera": "Lic. en Actuaría",
        "lugares": 1,
        "tarea": "Limpiarás los datos, harás las gráficas y las pruebas estadísticas para comparar los cultivos."
      }
    ],
    "integrantes": [
      {
        "nombre": "Fernanda O.",
        "carrera": "Lic. en Biología"
      },
      {
        "nombre": "Diego H.",
        "carrera": "Lic. en Biología"
      },
      {
        "nombre": "Ana J.",
        "carrera": "Ing. Ambiental"
      }
    ]
  },
  {
    "id": 6,
    "cat": "art",
    "type": "Evento",
    "title": "Ensamble de música latinoamericana",
    "fac": "Artes",
    "campus": "Centro",
    "fechaISO": "2026-12-17",
    "dias": [
      "jue"
    ],
    "franja": "noche",
    "spots": 6,
    "desc": "Ensamble abierto para montar tres piezas de música latinoamericana (un son jarocho, una cumbia y un bolero) y presentarlas en el festival cultural de diciembre en el Complejo Cultural Universitario. No hace falta ser de Artes: basta con tocar un instrumento o cantar y comprometerse a ensayar una vez por semana.",
    "steps": [
      "Elegir los arreglos según los instrumentos del grupo",
      "Ensayar cada jueves durante cuatro semanas",
      "Hacer un ensayo general con sonido",
      "Presentarnos en el festival cultural de diciembre"
    ],
    "org": "Julián E. · 4.º semestre, Música",
    "place": "Complejo Cultural Universitario",
    "when": "Jueves, 18:00 a 20:00",
    "roles": [
      {
        "perfil": "Percusión",
        "carrera": "Cualquier carrera",
        "lugares": 2,
        "tarea": "Tocarás cajón, güiro o congas; si tienes tu instrumento, mejor, y si no, el taller presta algunos."
      },
      {
        "perfil": "Voces",
        "carrera": "Cualquier carrera",
        "lugares": 2,
        "tarea": "Cantarás la voz principal o los coros en las tres piezas."
      },
      {
        "perfil": "Cuerdas",
        "carrera": "Lic. en Música",
        "lugares": 2,
        "tarea": "Tocarás guitarra, jarana o violín; se requiere leer partitura básica."
      }
    ],
    "integrantes": [
      {
        "nombre": "Julián E.",
        "carrera": "Lic. en Música"
      },
      {
        "nombre": "Mariana F.",
        "carrera": "Lic. en Psicología"
      }
    ]
  },
  {
    "id": 7,
    "cat": "dep",
    "type": "Evento",
    "title": "Torneo relámpago de fútbol 7 interfacultades",
    "fac": "Cultura Física",
    "campus": "CU",
    "fechaISO": "2026-12-06",
    "dias": [
      "dom"
    ],
    "franja": "manana",
    "spots": 5,
    "desc": "Torneo relámpago de fútbol 7 con equipos mixtos formados por estudiantes de distintas facultades, para que la gente se conozca fuera del salón. Se juega en una sola mañana con partidos de 20 minutos. Si vienes sin equipo, te integramos a uno; también buscamos apoyo para arbitrar los partidos.",
    "steps": [
      "Registrar a los participantes y formar equipos mixtos",
      "Sortear los grupos y publicar el calendario",
      "Jugar la fase de grupos y la final en una mañana",
      "Premiar a los primeros lugares y al juego limpio"
    ],
    "org": "Óscar N. · 6.º semestre, Cultura Física",
    "place": "Zona deportiva de CU",
    "when": "Domingo, 9:00 a 14:00",
    "roles": [
      {
        "perfil": "Jugadoras y jugadores",
        "carrera": "Cualquier carrera",
        "lugares": 4,
        "tarea": "Jugarás en un equipo mixto con estudiantes de otras facultades; no se necesita experiencia previa."
      },
      {
        "perfil": "Arbitraje",
        "carrera": "Lic. en Cultura Física",
        "lugares": 1,
        "tarea": "Arbitrarás los partidos y llevarás el registro de goles y tarjetas."
      }
    ],
    "integrantes": [
      {
        "nombre": "Óscar N.",
        "carrera": "Lic. en Cultura Física"
      },
      {
        "nombre": "Valeria D.",
        "carrera": "Lic. en Derecho"
      },
      {
        "nombre": "Hugo R.",
        "carrera": "Lic. en Medicina"
      }
    ]
  },
  {
    "id": 8,
    "cat": "dis",
    "type": "Evento",
    "title": "Taller: crea tu primer prototipo navegable",
    "fac": "Ciencias de la Computación",
    "campus": "En línea",
    "fechaISO": "2027-01-14",
    "dias": [
      "jue"
    ],
    "franja": "noche",
    "spots": 12,
    "desc": "Sesión práctica en línea de dos horas para aprender a convertir una idea en un prototipo navegable, aunque nunca hayas usado una herramienta de diseño. Trabajaremos sobre un ejemplo real y al final cada participante tendrá su propio prototipo de tres pantallas para usar en sus proyectos o concursos.",
    "steps": [
      "Explicar qué es un prototipo y para qué sirve",
      "Dibujar en papel las pantallas de una idea",
      "Construir el prototipo paso a paso",
      "Compartirlo y recibir retroalimentación"
    ],
    "org": "Arely C. · 8.º semestre, Computación",
    "place": "Videollamada (el enlace llega al ser aceptado)",
    "when": "Jueves, 19:00 a 21:00",
    "roles": [
      {
        "perfil": "Participantes",
        "carrera": "Cualquier carrera",
        "lugares": 12,
        "tarea": "Asistirás a la sesión en línea con computadora y crearás tu propio prototipo de tres pantallas."
      }
    ],
    "integrantes": [
      {
        "nombre": "Arely C.",
        "carrera": "Ing. en Ciencias de la Computación"
      }
    ]
  },
  {
    "id": 9,
    "cat": "tec",
    "type": "Concurso",
    "title": "Robot seguidor de línea para concurso",
    "fac": "Electrónica",
    "campus": "CU2",
    "fechaISO": "2026-12-15",
    "dias": [
      "mar"
    ],
    "franja": "tarde",
    "spots": 1,
    "desc": "Vamos a competir en el concurso regional de robots seguidores de línea en diciembre. Ya tenemos el chasis, los motores y los sensores infrarrojos montados; falta programar el control para que el robot siga la pista a buena velocidad sin salirse en las curvas, y hacer pruebas en una pista igual a la del concurso.",
    "steps": [
      "Calibrar los sensores infrarrojos",
      "Programar el control de velocidad y dirección",
      "Probar en una pista de práctica y ajustar",
      "Competir en el concurso regional"
    ],
    "org": "Emilio Z. · 7.º semestre, Mecatrónica",
    "place": "Laboratorio de robótica, CU2",
    "when": "Martes, 15:00 a 18:00",
    "roles": [
      {
        "perfil": "Programación de control",
        "carrera": "Ing. Mecatrónica",
        "lugares": 1,
        "tarea": "Programarás el control PID del robot en C y lo ajustarás en las pruebas de pista."
      }
    ],
    "integrantes": [
      {
        "nombre": "Emilio Z.",
        "carrera": "Ing. Mecatrónica"
      },
      {
        "nombre": "Regina A.",
        "carrera": "Ing. en Electrónica"
      },
      {
        "nombre": "Tomás K.",
        "carrera": "Ing. Mecatrónica"
      }
    ]
  }
];
