// ─────────────────────────────────────────────────────────────
// 📁  EVIDENCIAS DE APRENDIZAJE, ORGANIZADAS POR UNIDAD
// El curso tiene varias unidades; aquí solo van las que ya llevas.
// Para agregar una unidad nueva más adelante, duplica un objeto
// completo del arreglo `unidades` (con su propio `evidencias: []`).
//
// Cada unidad tiene:
//   id          -> identificador único (se usa como ancla, sin espacios)
//   numero      -> número de unidad (se muestra como "Unidad N")
//   nombre      -> nombre de la unidad
//   evidencias  -> arreglo de tarjetas de evidencia de esa unidad
//
// Cada evidencia tiene:
//   id           -> identificador único GLOBAL (no repetir entre unidades,
//                   se usa como ancla del índice de actividades)
//   title        -> Nombre de la actividad/proyecto
//   date         -> Cuándo se realizó
//   description  -> Qué es la evidencia
//   resultados   -> Lo aprendido / el logro obtenido
//   reflexion    -> Reflexión personal
//   archivo      -> tu evidencia en PDF: pon la ruta al archivo dentro de
//                   /public/evidencias/ (ej. '/evidencias/actividad1.pdf')
//                   o una URL externa (Drive, GitHub, etc.). Se muestra como
//                   botón "Ver PDF" en la tarjeta.
//   link         -> (opcional) URL extra del proyecto desplegado / repo
//   tags         -> lista corta de tecnologías/temas
//   isPlaceholder-> true mientras no hayas editado la tarjeta
// ─────────────────────────────────────────────────────────────

export const unidades = [
  {
    id: 'unidad-1',
    numero: 1,
    nombre: 'Introducción y Fundamentos de Cómputo en la Nube',
    evidencias: [
      {
        id: 'u1-actividad-1',
        title: 'Introducción a los conceptos del Cómputo en la Nube', // ✏️ EDITA
        date: '8-Agosto-2026', // ✏️ EDITA
        description: 'Lee el material de la unidad y realiza un resumen de los que comprendes sobre los conceptos fundamentales del Cómputo en la Nube', // ✏️ EDITA
        resultados: 'Se logró comprender los conceptos fundamentales del Cómputo en la Nube y su importancia en el desarrollo de aplicaciones modernas.', // ✏️ EDITA
        reflexion: 'Esta actividad me permitió entender la relevancia del Cómputo en la Nube en el contexto actual de la tecnología, así como su impacto en la eficiencia y escalabilidad de los servicios digitales.', // ✏️ EDITA
        archivo: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\A1.1-JAPP.pdf', // ✏️ EDITA: ej. '/evidencias/u1-actividad1.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u1-actividad-2',
        title: 'Síntesis de las Características de concepto de Cómputo en la Nube.', // ✏️ EDITA
        date: '31-Agosto-2026', // ✏️ EDITA
        description: 'Síntesis de las características principales del Cómputo en la Nube.', // ✏️ EDITA
        resultados: 'Se logró identificar y comprender las características clave del Cómputo en la Nube.', // ✏️ EDITA
        reflexion: 'Esta actividad me permitió entender mejor las ventajas y desventajas del Cómputo en la Nube, lo que es fundamental para tomar decisiones informadas en el desarrollo de aplicaciones.', // ✏️ EDITA
        archivo: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\A1.2-JAPP.pdf', // ✏️ EDITA: ej. '/evidencias/u1-actividad2.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u1-actividad-3',
        title: 'Ventajas, Desventajas y Riesgos del Cómputo en la Nube', // ✏️ EDITA
        date: '1-Septiembre-2026', // ✏️ EDITA
        description: 'Análisis de las ventajas, desventajas y riesgos asociados con el uso del Cómputo en la Nube.', // ✏️ EDITA
        resultados: 'Se logró identificar y comprender los principales beneficios, desventajas y riesgos del Cómputo en la Nube.', // ✏️ EDITA
        reflexion: 'Esta actividad me permitió evaluar críticamente los aspectos positivos y negativos del Cómputo en la Nube, lo que es esencial para tomar decisiones informadas en el diseño de soluciones tecnológicas.', // ✏️ EDITA
        archivo: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\A1.3-JAPP.pdf', // ✏️ EDITA: ej. '/evidencias/u1-actividad3.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u1-actividad-4',
        title: 'Tipos de servicios de Cómputo en la Nube', // ✏️ EDITA
        date: '2-Septiembre-2026', // ✏️ EDITA
        description: 'Síntesis de los diferentes tipos de servicios ofrecidos por las plataformas de Cómputo en la Nube.', // ✏️ EDITA
        resultados: 'Se logró identificar y comprender los principales tipos de servicios del Cómputo en la Nube.', // ✏️ EDITA
        reflexion: 'Esta actividad me permitió entender las diferencias entre los diversos tipos de servicios en la nube y cómo cada uno puede ser utilizado según las necesidades del proyecto.', // ✏️ EDITA
        archivo: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\A1.4-JAPP.pdf', // ✏️ EDITA: ej. '/evidencias/u1-actividad4.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u1-actividad-5',
        title: 'Actividad Modalidad de implementación de CN', // ✏️ EDITA
        date: '3-Septiembre-2026', // ✏️ EDITA
        description: 'Síntesis de las modalidades de implementación del Cómputo en la Nube.', // ✏️ EDITA
        resultados: 'Se logró identificar y comprender las principales modalidades de implementación del Cómputo en la Nube.', // ✏️ EDITA
        reflexion: 'Esta actividad me permitió entender las diferentes formas en que se puede implementar el Cómputo en la Nube y cómo cada una afecta el diseño y la gestión de aplicaciones.', // ✏️ EDITA
        archivo: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\A1.5-JAPP.pdf', // ✏️ EDITA: ej. '/evidencias/u1-actividad5.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u1-actividad-6',
        title: 'Mapa mental de los elementos del Cómputo en la Nube', // ✏️ EDITA
        date: '4-Septiembre-2026', // ✏️ EDITA
        description: 'Síntesis de los elementos fundamentales del Cómputo en la Nube.', // ✏️ EDITA
        resultados: 'Se logró identificar y comprender los principales elementos del Cómputo en la Nube.', // ✏️ EDITA
        reflexion: 'Esta actividad me permitió visualizar y organizar los conceptos clave del Cómputo en la Nube, lo que facilitó su comprensión y aplicación práctica.', // ✏️ EDITA
        archivo: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\A1.6-JAPP.pdf', // ✏️ EDITA: ej. '/evidencias/u1-actividad6.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'unidad-2',
    numero: 2,
    nombre: 'Arquitectura de la Nube',
    evidencias: [
      {
        id: 'u2-actividad-1',
        title: 'Explorar la plataforma AWS', // ✏️ EDITA
        date: '10-Septiembre-2026', // ✏️ EDITA
        description: 'Actividad individual de exploración de la plataforma AWS, donde se investigan los servicios y características principales de la nube de Amazon.',
        resultados: 'Se logró familiarizarse con la interfaz de AWS, identificar los servicios más utilizados y comprender cómo se estructuran los recursos en la nube.',
        reflexion: 'Esta actividad me permitió entender la importancia de la nube en el desarrollo de aplicaciones modernas y cómo AWS facilita la implementación de soluciones escalables y seguras.',
        archivo: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\2.1 Explorar servicios aws.pdf', // ✏️ EDITA: ej. '/evidencias/u2-actividad1.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u2-actividad-2',
        title: 'Explorar plataforma Google Cloud', // ✏️ EDITA
        date: '11-Septiembre-2026', // ✏️ EDITA
        description: 'Exploración de la plataforma Google Cloud, investigando sus servicios y características principales.',
        resultados: 'Se logró familiarizarse con la interfaz de Google Cloud, identificar los servicios más utilizados y comprender cómo se estructuran los recursos en la nube.',
        reflexion: 'Esta actividad me permitió entender la importancia de la nube en el desarrollo de aplicaciones modernas y cómo Google Cloud facilita la implementación de soluciones escalables y seguras.',
        archivo: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\2.2 Explorar servicios google cloud.pdf', // ✏️ EDITA: ej. '/evidencias/u2-actividad2.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u2-actividad-3',
        title: 'Explorar la plataforma MS Azure', // ✏️ EDITA
        date: '15-Septiembre-2026', // ✏️ EDITA
        description: 'Exploración de la plataforma MS Azure, investigando sus servicios y características principales.',
        resultados: 'Se logró familiarizarse con la interfaz de MS Azure, identificar los servicios más utilizados y comprender cómo se estructuran los recursos en la nube.',
        reflexion: 'Esta actividad me permitió entender la importancia de la nube en el desarrollo de aplicaciones modernas y cómo MS Azure facilita la implementación de soluciones escalables y seguras.', // ✏️ EDITA
        archivo: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\2.3 Explorar servicios ms azure.pdf', // ✏️ EDITA: ej. '/evidencias/u2-actividad3.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'unidad-3',
    numero: 3,
    nombre: 'Consideraciones para el desarrollo',
    evidencias: [
      {
        id: 'u3-actividad-3.1',
        title: 'Implementar una arquitectura web local', // ✏️ EDITA
        date: '4-Octubre-2026', // ✏️ EDITA
        description: 'Implementación de una arquitectura web local utilizando un servidor web y una base de datos para simular un entorno de desarrollo en la nube.', // ✏️ EDITA
        resultados: 'Se logró implementar una arquitectura web local funcional, comprendiendo la interacción entre el servidor web y la base de datos.', // ✏️ EDITA
        reflexion: 'Esta actividad me permitió entender cómo se estructura una arquitectura web y cómo los diferentes componentes interactúan entre sí, lo que es fundamental para el desarrollo de aplicaciones en la nube.', // ✏️ EDITA
        archivo: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\2.1 Explorar servicios aws.pdf', // ✏️ EDITA: ej. '/evidencias/u2-actividad1.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u3-actividad-3.2',
        title: 'Utilización de servicios de MS Azure', // ✏️ EDITA
        date: '7-Octubre-2026', // ✏️ EDITA
        description: 'Exploración de la plataforma MS Azure, investigando sus servicios y características principales.',
        resultados: 'Se logró familiarizarse con la interfaz de MS Azure, identificar los servicios más utilizados y comprender cómo se estructuran los recursos en la nube.',
        reflexion: 'Esta actividad me permitió entender la importancia de la nube en el desarrollo de aplicaciones modernas y cómo MS Azure facilita la implementación de soluciones escalables y seguras.',
        archivo: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\Reporte de Práctica - Microservicios Azure Maps (1).pdf', // ✏️ EDITA: ej. '/evidencias/u2-actividad2.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u3-actividad-3.3',
        title: 'Conceptos de virtualizacion y doquerizacion', // ✏️ EDITA
        date: '15-Octubre-2026', // ✏️ EDITA
        description: 'Realizar un ejeicio en linea que contiene conceptos y preguntas de opcion multiple para poder diferenciar los conceptos',
        resultados: 'Se logro diferenciar los conceptos de virtualizacion y doquerizacion, comprendiendo sus diferencias y aplicaciones en el desarrollo de aplicaciones en la nube.',
        reflexion: 'Logre diferenciar ambos conceptos', // ✏️ EDITA
        archivo: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\JAPP-3.3 (1).pdf', // ✏️ EDITA: ej. '/evidencias/u2-actividad3.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u3-actividad-3.4',
        title: 'Practicas Windows o Mac a Ubuntu Server con Dockers', // ✏️ EDITA
        date: '23-Octubre-2026', // ✏️ EDITA
        description: 'Realizar practicas de instalacion y configuracion de Dockers en Windows o Mac a Ubuntu Server, para poder contenerizar aplicaciones y facilitar su despliegue en diferentes entornos.',
        resultados: 'Se logró instalar y configurar Dockers en Windows , comprendiendo cómo la contenerización facilita el despliegue de aplicaciones en diferentes entornos.', // ✏️ EDITA
        reflexion: 'Esta actividad me permitió entender la importancia de la contenerización en el desarrollo de aplicaciones modernas y cómo Docker facilita la implementación de soluciones escalables y seguras.', // ✏️ EDITA
        archivo: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\Docker_Windows_Mac-Ubuntu.pdf', // ✏️ EDITA: ej. '/evidencias/u2-actividad3.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      
    ],
  },
  {
    id: 'unidad-4',
    numero: 4,
    nombre: 'Seguridad ',
    evidencias: [
      {
        id: 'u4-actividad-4.1',
        title: 'Quien protege mis archivos en la nube?', // ✏️ EDITA
        date: '28-Octubre-2026', // ✏️ EDITA
        description: '',
        resultados: '', 
        archivo: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\cu1.pdf', // ✏️ EDITA: ej. '/evidencias/u2-actividad1.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u4-actividad-4.1.1',
        title: 'NIS-SP-500', // ✏️ EDITA
        date: '31-Octubre-2026', // ✏️ EDITA
        description: '',
        resultados: '', 
        archivo: '', // ✏️ EDITA: ej. '/evidencias/u2-actividad1.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u4-actividad-4.1',
        title: 'Practica de seguridad informatica escalada de privilegios', // ✏️ EDITA
        date: '04-Noviembre-2026', // ✏️ EDITA
        description: 'Practica de seguridad informatica escalada de privilegios', // ✏️ EDITA
        resultados: 'Se logro comprender los conceptos de seguridad informática y la importancia de proteger los sistemas y datos contra posibles amenazas y vulnerabilidades.', // ✏️ EDITA
        archivo: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\cu1.pdf', // ✏️ EDITA: ej. '/evidencias/u2-actividad1.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u4-actividad-4.2',
        title: 'Inyeccion SQL', // ✏️ EDITA
        date: '06-Noviembre-2026', // ✏️ EDITA
        description: '',
        resultados: '', 
        archivo: '', // ✏️ EDITA: ej. '/evidencias/u2-actividad1.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u4-actividad-4.3',
        title: 'Seguridad en servidor web Apache2', // ✏️ EDITA
        date: '08-Noviembre-2026', // ✏️ EDITA
        description: 'Realizar practicas de seguridad en servidor web Apache2, aplicando configuraciones y medidas de seguridad para proteger el servidor y los datos alojados en él.', // ✏️ EDITA
        resultados: 'Se logró aplicar configuraciones y medidas de seguridad en el servidor web Apache2, comprendiendo la importancia de proteger los servidores y los datos alojados en ellos.', // ✏️ EDITA
        archivo: '', // ✏️ EDITA: ej. '/evidencias/u2-actividad1.pdf'
        link: '',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u4-actividad-4.4',
        title: 'Encontrar la contraseña ', // ✏️ EDITA
        date: '15-Septiembre-2026', // ✏️ EDITA
        description: 'Encontrar la contraseña de un archivo comprimido protegido con contraseña, utilizando técnicas de fuerza bruta y diccionario para recuperar la contraseña y acceder al contenido del archivo.', // ✏️ EDITA
        resultados: 'Se logró encontrar la contraseña de un archivo comprimido protegido con contraseña, utilizando técnicas de fuerza bruta y diccionario.', // ✏️ EDITA
        archivo: '', // ✏️ EDITA: ej. '/evidencias/u2-actividad1.pdf'
        link: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\JAPP 4.4 (1).pdf',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u4-actividad-4.5',
        title: 'Politicas de ciberseguridad en CN', // ✏️ EDITA
        date: '15-Septiembre-2026', // ✏️ EDITA
        description: 'En el cuaderno escribe un resumen de las politicas de ciberseguridad en Cómputo en la Nube, investigando las mejores prácticas y medidas de seguridad para proteger los datos y servicios en la nube.', // ✏️ EDITA
        resultados: 'Se logró comprender las políticas de ciberseguridad en Cómputo en la Nube, identificando las mejores prácticas y medidas de seguridad para proteger los datos y servicios en la nube.', // ✏️ EDITA
        archivo: '', // ✏️ EDITA: ej. '/evidencias/u2-actividad1.pdf'
        resultados: '', 
        archivo: '', // ✏️ EDITA: ej. '/evidencias/u2-actividad1.pdf'
        link: 'public\evidencias\JAPP 4.5 (1).pdf',
        tags: [],
        isPlaceholder: false,
      },
      {
        id: 'u4-actividad-4.6',
        title: 'Analisis de tráfico de red con Wireshark', // ✏️ EDITA
        date: '15-Septiembre-2026', // ✏️ EDITA
        description: 'Realizar análisis de tráfico de red utilizando Wireshark, capturando y analizando paquetes de datos para identificar problemas de red y seguridad.', // ✏️ EDITA
        resultados: 'Se logró realizar análisis de tráfico de red utilizando Wireshark, identificando problemas de red y seguridad.', // ✏️ EDITA
        archivo: '', // ✏️ EDITA: ej. '/evidencias/u2-actividad1.pdf'
        link: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\JAPP 4.6 (1).pdf',
        tags: [],
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'unidad-5',
    numero: 5,
    nombre: 'Diseño y desarrollo de aplicaciones en la nube',
    evidencias: [
      {
        id: 'u5-actividad-5.1',
        title: 'Despliegue de aplicación CRUD en la nube', // ✏️ EDITA
        date: '2-Diciembre-2026', // ✏️ EDITA
        description: 'Se realizó el despliegue de una aplicación CRUD (Crear, Leer, Actualizar, Eliminar) en la nube, utilizando servicios de hosting y bases de datos en la nube para alojar y gestionar la aplicación.', // ✏️ EDITA
        resultados: 'Se logró desplegar una aplicación CRUD funcional en la nube, comprendiendo los pasos necesarios para configurar el entorno de hosting y la base de datos.', // ✏️ EDITA
        reflexion: 'Esta actividad me permitió entender el proceso completo de despliegue de aplicaciones en la nube, desde la configuración del entorno hasta la gestión de la base de datos, lo que es esencial para el desarrollo de aplicaciones modernas.', // ✏️ EDITA
        resultados: '', 
        archivo: '', // ✏️ EDITA: ej. '/evidencias/u2-actividad1.pdf'
        link: 'C:\\Users\\DELL\\Downloads\\portafolio-evidencias\\public\\evidencias\\JAPP.5.1.pdf',
        tags: [],
        isPlaceholder: false,
      },
      
    ],
  },
]
