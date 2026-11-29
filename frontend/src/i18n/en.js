export default {
  nav: {
    home: 'HOME',
    projects: 'PROJECTS',
    about: 'ABOUT',
    switchLang: 'Switch language',
    toggleDark: 'Toggle dark mode',
    toggleMenu: 'Toggle navigation menu',
    skipToContent: 'Skip to main content',
    cv: 'CV',
    mainNavigation: 'Main navigation',
    socialLinks: 'Social links',
    menu: 'Navigation menu',
  },
  approach: {
    eyebrow: 'APPROACH',
    title: 'How I work',
    items: {
      optimize: {
        title: 'I measure before optimizing',
        text: 'I measure resource usage and latency before changing the architecture. I optimize where there is evidence, not by intuition.',
      },
      stability: {
        title: 'I design for controlled failure',
        text: 'Validation at system boundaries, explicit error handling, and integration tests against real dependencies.',
      },
      compatibility: {
        title: 'I keep deployments portable',
        text: 'Containers, environment-based configuration, and reproducible deployments. Less dependence on one specific machine.',
      },
      documentation: {
        title: 'I document decisions',
        text: 'Contracts, migrations, and architecture decisions are written down so another person can continue the work.',
      },
    },
  },
  home: {
    metaTitle: 'Diogenes Quintero — Backend Java Developer',
    metaDescription:
      'Backend Java developer. I build systems that handle money and customer data, with accounts that balance and information separated by company.',
  },
  hero: {
    name: 'DIOGENES QUINTERO',
    title: 'BACKEND JAVA DEVELOPER',
    capabilities: 'Java · Spring Boot · PostgreSQL · Docker',
    tagline:
      'I build systems that handle money and customer data: the accounts balance, each company sees only its own information, and a failure never turns into lost money.',
    cta: {
      projects: 'View projects',
      contact: 'Contact',
      about: 'About me →',
    },
  },
  projects: {
    title: 'PROJECTS',
    eyebrow: 'WORK',
    metaTitle: 'Projects — Diogenes Quintero',
    metaDescription:
      'Java backend projects: a SaaS for small-business accounting, a microservices bank, and business APIs, with tests and continuous deployment.',
    viewSource: 'View source code',
    viewVideo: 'View walkthrough',
    openProject: 'Open project details',
    theProblem: 'CONTEXT',
    theSolution: 'SOLUTION',
    context: 'TEAM CONTEXT',
    contribution: 'MY CONTRIBUTION',
    components: 'COMPONENTS',
    keyDecisions: 'KEY DECISIONS',
    empty: 'No projects yet.',
    diagram: 'Architecture',
    video: 'Walkthrough',
    tryDemo: 'Try demo',
    tryApi: 'Explore API',
    home: {
      eyebrow: 'SELECTED WORK',
      title: 'Projects',
      featured: 'FEATURED',
      viewCase: 'View full case',
      viewAll: 'View all projects',
    },
    categories: {
      'personal-project': { eyebrow: 'WORK', title: 'Projects' },
      community: { eyebrow: 'TEAM', title: 'Collaborations' },
    },
    pymesAdmin: {
      name: 'Pymeq — Forensic Accounting',
      description:
        'Multi-tenant forensic accounting SaaS for SMEs: 9 analytical engines, a 0-100 financial health score, and reports, with OAuth2/JWT and schema isolation in PostgreSQL.',
      problem:
        'SMEs and their accountants needed to turn invoices, costs, and sales into an actionable reading of financial health, without mixing each organization’s data and while keeping a single deployment.',
      solution:
        'I developed the product: a WebFlux gateway that validates JWT and injects identity, Auth with OAuth2 (Google/Facebook) and refresh-token rotation, and Core with 10 modules (invoices with ITBMS, expenses, loans, equity, sales, accounting, analytics, and PDF reports) over two isolated PostgreSQL schemas.',
      decisions: [
        '9 CTE analytical engines and a 0-100 financial health score across profitability, efficiency, stability, and growth.',
        '639 backend tests in CI: 169 unit and 58 integration in Auth, 285 and 78 in Core, and 49 in Gateway.',
        'Six-hour idempotency, per-tenant numbering, access auditing, and four-role RBAC.',
        'Multi-architecture Docker, continuous deployment on Oracle Cloud, and monitoring with VictoriaMetrics and Grafana.',
      ],
    },
    byteBank: {
      name: 'ByteBank — Money integrity',
      description:
        'Collaboration on a 7-microservice bank (Java 17, Kafka) inherited from another team. My work focused on money leaks, concurrency, and fraud controls.',
      problem:
        'The team received a repository with defects that moved money incorrectly: negative amounts, failed credits that were never reversed, concurrent transfers that overdrew accounts, and a fraud service nobody called.',
      solution:
        'My contribution: amount validation and automatic reversal, destination-status checks before debiting, SELECT ... FOR UPDATE locking on balances, fail-closed integration with ms-fraud, manager approval above €5,000, and a 0.5% fee with a €1 minimum on external transfers.',
      decisions: [
        'SELECT ... FOR UPDATE serializes debits and credits: four €30 transfers against €100 leave three completed and one rejected for insufficient funds.',
        'Fail-closed: if ms-fraud does not respond, the transfer returns 503 and no money moves.',
        'Fraud rules for amount (€20,000), external destination, and frequency (sixth check within 10 minutes).',
        '191 tests in CI across nine modules, with real PostgreSQL through Testcontainers.',
      ],
    },
    fleetControl: {
      name: 'Fleet Control',
      description:
        'Fleet management backend made up of 9 autonomous microservices, with demo data generated by a fixed-seed seeder.',
      problem:
        'The project required independent services that could start and generate reproducible data without relying on a shared database.',
      solution:
        'I built the Spring Boot microservices, packaged them with Docker, and automated their pipelines with GitHub Actions.',
      decisions: [
        '9 autonomous services with separate responsibilities.',
        'Fixed-seed seeder for reproducible demo data.',
        'Docker and GitHub Actions per service.',
      ],
    },
    carRent: {
      name: 'Car Rental API',
      description:
        'Vehicle rental REST API with JWT authentication, role-based authorization, notifications, and operational reports.',
      problem:
        'The business needed to centralize its fleet, customers, and contracts, and generate reports without relying on spreadsheets.',
      solution:
        'I built the API with Java, Spring Boot, and MySQL. It includes JWT, ADMIN/USER roles, OpenAPI, PDF/Excel reports, WebSocket alerts, and SMS with interchangeable providers.',
      decisions: [
        'Strategy pattern to switch between Twilio and Vonage through configuration.',
        'WebSocket alerts for rentals nearing their return date.',
        'Flyway for versioned schema migrations.',
        'iText and Apache POI for PDF and Excel reports.',
      ],
    },
    employeeManagement: {
      name: 'Employee Management System',
      description:
        'Full-stack system for managing a bar’s attendance, schedules, consumption, and payroll, with weekly reports sent by email.',
      problem:
        'The business needed to replace manual attendance and payroll tracking with a centralized workflow.',
      solution:
        'I applied hexagonal architecture with Spring Boot, Flyway migrations on MySQL, JWT security, and Thymeleaf PDF reports sent by email. The frontend uses Vue.js and Quasar.',
      decisions: [
        'Application/domain/infrastructure separation to isolate business rules.',
        'Flyway to keep the schema versioned.',
        'Thymeleaf to generate weekly reports.',
      ],
    },
  },
  contact: {
    title: 'CONTACT',
    eyebrow: "LET'S TALK",
    emailLabel: 'Email me',
    copy: 'Copy email',
    copied: 'Email copied',
    close: 'Close',
  },
  about: {
    metaTitle: 'About — Diogenes Quintero',
    metaDescription:
      'Backend Java developer with experience in Spring Boot, financial products, databases, and service deployment.',
    title: 'Diogenes Quintero',
    subtitle: 'Backend Java · Systems that move money',
    bio: 'I build and maintain the backend of products that handle money and customer data. My job is to keep the accounts balanced, make sure each company sees only its own information, and prevent a failure from turning into lost money. I work with Java and Spring Boot, deploy with containers, and write down decisions so the team can carry on.',
    whatIBring: 'How I contribute to a team',
    skillsEyebrow: 'SKILLS',
    connectEyebrow: 'CONNECT',
    connectTitle: "Let's connect",
    skills: {
      dinero: {
        title: "Money that doesn't go missing",
        text: 'If an operation fails halfway through, it is undone. Every movement is recorded so it can be reviewed.',
      },
      acceso: {
        title: 'Each customer sees only their own',
        text: 'I separate information by company and define what each type of user can do.',
      },
      pruebas: {
        title: 'Testing before it breaks',
        text: 'I test critical flows against a real database, not just simulations.',
      },
      entrega: {
        title: 'Delivering and operating',
        text: 'I deploy with containers, automate tests and releases, and watch what happens in the system.',
      },
    },
    downloadCvEs: 'Download CV (ES)',
    downloadCvEn: 'Download CV (EN)',
    website: 'Website',
  },
  stackSection: {
    eyebrow: 'TECH STACK',
    title: 'Technologies',
    languages: 'LANGUAGES',
    frameworks: 'FRAMEWORKS',
    databases: 'DATABASES',
    messaging: 'MESSAGING',
    devops: 'DEVOPS',
    testing: 'TESTING / BUILD',
    security: 'SECURITY / DOCS',
  },
  errors: {
    notFound: 'Nothing here.',
    goHome: 'Go home',
  },
}
