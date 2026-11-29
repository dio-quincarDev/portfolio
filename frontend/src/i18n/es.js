export default {
  nav: {
    home: 'INICIO',
    projects: 'PROYECTOS',
    about: 'SOBRE MÍ',
    switchLang: 'Cambiar idioma',
    toggleDark: 'Cambiar modo oscuro',
    toggleMenu: 'Abrir/cerrar menú de navegación',
    skipToContent: 'Ir al contenido principal',
    cv: 'CV',
    mainNavigation: 'Navegación principal',
    socialLinks: 'Enlaces sociales',
    menu: 'Menú de navegación',
  },
  approach: {
    eyebrow: 'ENFOQUE',
    title: 'Cómo trabajo',
    items: {
      optimize: {
        title: 'Mido antes de optimizar',
        text: 'Prefiero medir el consumo y la latencia antes de cambiar la arquitectura. Optimizo donde hay evidencia, no por intuición.',
      },
      stability: {
        title: 'Diseño para fallar de forma controlada',
        text: 'Validación en los límites del sistema, manejo explícito de errores y pruebas de integración contra dependencias reales.',
      },
      compatibility: {
        title: 'Mantengo la portabilidad',
        text: 'Contenedores, configuración por entorno y despliegues reproducibles. Menos dependencia de una máquina concreta.',
      },
      documentation: {
        title: 'Documento las decisiones',
        text: 'Los contratos, las migraciones y las decisiones de arquitectura quedan escritos para que otra persona pueda continuar el trabajo.',
      },
    },
  },
  home: {
    metaTitle: 'Diógenes Quintero — Desarrollador Backend Java',
    metaDescription:
      'Desarrollador backend Java. Construyo sistemas que manejan dinero y datos de clientes, con las cuentas cuadrando y la información separada por empresa.',
  },
  hero: {
    name: 'DIÓGENES QUINTERO',
    title: 'DESARROLLADOR BACKEND JAVA',
    capabilities: 'Java · Spring Boot · PostgreSQL · Docker',
    tagline:
      'Construyo sistemas que manejan dinero y datos de clientes: las cuentas cuadran, cada empresa ve solo lo suyo y un fallo no termina en dinero perdido.',
    cta: {
      projects: 'Ver proyectos',
      contact: 'Contacto',
      about: 'Sobre mí →',
    },
  },
  projects: {
    title: 'PROYECTOS',
    eyebrow: 'TRABAJO',
    metaTitle: 'Proyectos — Diógenes Quintero',
    metaDescription:
      'Proyectos de backend Java: un SaaS de contabilidad para PyMEs, un banco de microservicios y APIs de negocio, con pruebas y despliegue continuo.',
    viewSource: 'Ver código fuente',
    viewVideo: 'Ver video explicativo',
    openProject: 'Abrir detalle del proyecto',
    theProblem: 'CONTEXTO',
    theSolution: 'SOLUCIÓN',
    context: 'CONTEXTO DEL EQUIPO',
    contribution: 'MI APORTE',
    components: 'COMPONENTES',
    keyDecisions: 'DECISIONES CLAVE',
    empty: 'No hay proyectos aún.',
    diagram: 'Arquitectura',
    video: 'Video',
    tryDemo: 'Probar demo',
    tryApi: 'Explorar API',
    home: {
      eyebrow: 'SELECCIÓN',
      title: 'Proyectos',
      featured: 'DESTACADO',
      viewCase: 'Ver caso completo',
      viewAll: 'Ver todos los proyectos',
    },
    categories: {
      'personal-project': { eyebrow: 'TRABAJO', title: 'Proyectos' },
      community: { eyebrow: 'EQUIPO', title: 'Colaboraciones' },
    },
    pymesAdmin: {
      name: 'Pymeq — Forensic Accounting',
      description:
        'SaaS multi-tenant de contabilidad forense para PyMEs: 9 motores analíticos, salud financiera 0-100 y reportes, con OAuth2/JWT y aislamiento por esquemas en PostgreSQL.',
      problem:
        'Las PyMEs y sus contadores necesitaban convertir facturas, gastos y ventas en una lectura accionable de su salud financiera, sin mezclar los datos de cada organización y manteniendo un solo despliegue.',
      solution:
        'Desarrollé el producto: gateway WebFlux que valida JWT e inyecta la identidad, auth con OAuth2 (Google/Facebook) y rotación de refresh, y core con 10 módulos (facturas con ITBMS, gastos, préstamos, patrimonio, ventas, contabilidad, analytics y reportes PDF) sobre dos esquemas PostgreSQL aislados.',
      decisions: [
        '9 motores analíticos CTE y score de salud financiera 0-100 por rentabilidad, eficiencia, estabilidad y crecimiento.',
        '639 pruebas backend en CI: 169 unitarias y 58 de integración en Auth, 285 y 78 en Core, y 49 en Gateway.',
        'Idempotencia de 6 horas, numeración por tenant, auditoría de accesos y RBAC de 4 roles.',
        'Docker multi-arquitectura, despliegue continuo en Oracle Cloud y monitoreo con VictoriaMetrics y Grafana.',
      ],
    },
    byteBank: {
      name: 'ByteBank — Integridad del dinero',
      description:
        'Colaboración en un banco de 7 microservicios (Java 17, Kafka) sobre un código heredado. Mi aporte se centró en las fugas de dinero, la concurrencia y el antifraude.',
      problem:
        'El equipo recibió un repositorio con defectos que movían dinero mal: importes negativos, abonos fallidos que no se reversaban, transferencias simultáneas que sobregiraban la cuenta y un antifraude que nadie invocaba.',
      solution:
        'Mi aporte: validación de importes y reverso automático, comprobación de la cuenta destino antes del cargo, bloqueo SELECT ... FOR UPDATE sobre el saldo, integración fail-closed con ms-fraud, aprobación de gestor a partir de 5.000 € y comisión del 0,5 % con mínimo de 1 € en transferencias externas.',
      decisions: [
        'SELECT ... FOR UPDATE serializa cargos y abonos: 4 transferencias de 30 € sobre 100 € dejan 3 completadas y 1 rechazada por fondos insuficientes.',
        'Fail-closed: si ms-fraud no responde, la transferencia devuelve 503 y no mueve dinero.',
        'Reglas antifraude de importe (20.000 €), destino externo y frecuencia (sexta validación en 10 minutos).',
        '191 pruebas en CI sobre nueve módulos, con PostgreSQL real mediante Testcontainers.',
      ],
    },
    fleetControl: {
      name: 'Fleet Control',
      description:
        'Backend de gestión de flotas compuesto por 9 microservicios autónomos, con datos de demostración generados por un seeder de semilla fija.',
      problem:
        'El proyecto requería servicios independientes capaces de arrancar y generar datos reproducibles sin depender de una base compartida.',
      solution:
        'Desarrollé los microservicios con Spring Boot, los empaqueté con Docker y automaticé sus pipelines con GitHub Actions.',
      decisions: [
        '9 servicios autónomos con responsabilidades separadas.',
        'Seeder de semilla fija para datos de demostración reproducibles.',
        'Docker y GitHub Actions por servicio.',
      ],
    },
    carRent: {
      name: 'Car Rental API',
      description:
        'API REST de alquiler de vehículos con autenticación JWT, autorización por roles, notificaciones y reportes operativos.',
      problem:
        'El negocio necesitaba centralizar flota, clientes y contratos, además de generar reportes sin depender de hojas de cálculo.',
      solution:
        'Construí la API con Java, Spring Boot y MySQL. Incluye JWT, roles ADMIN/USER, OpenAPI, reportes PDF/Excel, alertas por WebSocket y SMS con proveedores intercambiables.',
      decisions: [
        'Patrón Strategy para alternar entre Twilio y Vonage mediante configuración.',
        'WebSocket para alertas de alquileres próximos a vencer.',
        'Flyway para migraciones versionadas del esquema.',
        'iText y Apache POI para generar reportes PDF y Excel.',
      ],
    },
    employeeManagement: {
      name: 'Employee Management System',
      description:
        'Sistema full-stack para gestionar asistencia, horarios, consumos y nóminas de un bar, con reportes semanales enviados por correo.',
      problem:
        'El negocio necesitaba reemplazar el registro manual de asistencia y nómina por un flujo centralizado.',
      solution:
        'Apliqué arquitectura hexagonal con Spring Boot, migraciones Flyway sobre MySQL, seguridad JWT y reportes PDF con Thymeleaf enviados por email. El frontend usa Vue.js y Quasar.',
      decisions: [
        'Separación application/domain/infrastructure para aislar las reglas del negocio.',
        'Flyway para mantener el esquema versionado.',
        'Thymeleaf para generar los reportes semanales.',
      ],
    },
  },
  contact: {
    title: 'CONTACTO',
    eyebrow: 'HABLEMOS',
    emailLabel: 'Escribir email',
    copy: 'Copiar email',
    copied: 'Email copiado',
    close: 'Cerrar',
  },
  about: {
    metaTitle: 'Sobre mí — Diógenes Quintero',
    metaDescription:
      'Desarrollador backend Java con experiencia en Spring Boot, productos financieros, bases de datos y despliegue de servicios.',
    title: 'Diógenes Quintero',
    subtitle: 'Backend Java · Sistemas que mueven dinero',
    bio: 'Construyo y mantengo el backend de productos que manejan dinero y datos de clientes. Mi trabajo es que las cuentas cuadren, que cada empresa vea solo su información y que un fallo no termine en dinero perdido. Trabajo con Java y Spring Boot, despliego con contenedores y dejo por escrito las decisiones para que el equipo pueda continuar.',
    whatIBring: 'Cómo aporto a un equipo',
    skillsEyebrow: 'HABILIDADES',
    connectEyebrow: 'CONECTEMOS',
    connectTitle: 'Conectemos',
    skills: {
      dinero: {
        title: 'Que el dinero no se pierda',
        text: 'Si una operación falla a mitad de camino, se deshace. Cada movimiento queda registrado para poder revisarlo.',
      },
      acceso: {
        title: 'Cada cliente ve solo lo suyo',
        text: 'Separo la información por empresa y defino qué puede hacer cada tipo de usuario.',
      },
      pruebas: {
        title: 'Probar antes de que falle',
        text: 'Pruebo los flujos críticos contra una base de datos real, no solo con simulaciones.',
      },
      entrega: {
        title: 'Entregar y operar',
        text: 'Despliego con contenedores, automatizo pruebas y despliegues, y reviso lo que pasa en el sistema.',
      },
    },
    downloadCvEs: 'Descargar CV (ES)',
    downloadCvEn: 'Descargar CV (EN)',
    website: 'Sitio web',
  },
  stackSection: {
    eyebrow: 'STACK',
    title: 'Tecnologías',
    languages: 'LENGUAJES',
    frameworks: 'FRAMEWORKS',
    databases: 'BASES DE DATOS',
    messaging: 'MENSAJERÍA',
    devops: 'DEVOPS',
    testing: 'TESTING / BUILD',
    security: 'SEGURIDAD / DOCS',
  },
  errors: {
    notFound: 'No hay nada aquí.',
    goHome: 'Ir al inicio',
  },
}
