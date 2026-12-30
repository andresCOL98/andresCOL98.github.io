import type { Lang } from '../i18n';

/**
 * Datos del CV en los dos idiomas, tomados de los CV en PDF.
 * El sitio es público: aquí NO van teléfono, dirección ni fecha de nacimiento.
 */
type Item = { etiqueta?: string; texto: string };

type Cv = {
  nombre: string;
  titular: string;
  ubicacion: string;
  resumen: string;
  perfil: string;
  enlaces: { texto: string; url: string }[];
  experiencia: {
    cargo: string;
    empresa: string;
    periodo: string;
    lugar: string;
    parrafos: string[];
    bloques?: { titulo: string; intro: string; items: Item[] }[];
  }[];
  educacion: { titulo: string; institucion: string; periodo: string; lugar: string }[];
  habilidades: { grupo: string; items: string[] }[];
  idiomas: { idioma: string; nivel: string }[];
  proyectos: Item[];
  /** Proyectos propios: no son experiencia laboral, pero muestran habilidades (por ejemplo Python/FastAPI e IA). */
  proyectosPersonales: { nombre: string; rol: string; periodo: string; intro: string; items: Item[]; stack: string[] }[];
  fortalezas: string[];
};

const stackOrkesta = ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Claude API', 'Docker'];

const enlaces = [
  { texto: 'GitHub', url: 'https://github.com/andresCOL98' },
  { texto: 'LinkedIn', url: 'https://www.linkedin.com/in/andres-camilo-cortes-velasquez-139b1b18a/' },
];

export const cv: Record<Lang, Cv> = {
  es: {
    nombre: 'Andres Camilo Cortes Velasquez',
    titular: 'Ingeniero de Software Full Stack · Desarrollo AI-Native / Agéntico',
    ubicacion: 'Santiago de Cali, Colombia',
    resumen:
      'Ingeniero full stack con más de 6 años construyendo productos web, móviles y en la nube (React, Node.js, Flutter, AWS). Trabajo de forma AI-native: flujos agénticos con Claude Code donde la spec va primero, subagentes especializados ejecutan el trabajo, verificaciones automáticas lo validan y una persona aprueba cada paso importante, entregando más rápido sin bajar el estándar de calidad.',
    perfil:
      'Ingeniero de Sistemas enfocado en desarrollo de software, bases de datos y modelado de datos relacionales. Aprendo rápido nuevos lenguajes, arquitecturas y herramientas de IA; trabajo bien en equipo, me comunico con claridad de forma escrita y verbal, y me motivan los problemas difíciles.',
    enlaces,
    experiencia: [
      {
        cargo: 'Desarrollador Full Stack (Semi Senior)',
        empresa: 'NYXN (antes Double V Partners)',
        periodo: 'Sep 2025 – Presente',
        lugar: 'Santiago de Cali, Valle del Cauca',
        parrafos: [
          'Desarrollo full stack para proyectos de clientes: apps móviles híbridas con Flutter, aplicaciones web con Angular y servicios backend con .NET. Asumí una app Android nativa legacy (Java), la refactoricé y optimicé, y por iniciativa propia la migré a Flutter para llevarla también a iOS.',
        ],
        bloques: [
          {
            titulo: 'DVPNYX Quoter / FORGE (Abr 2026 – Presente)',
            intro:
              'Desarrollador principal de la plataforma interna de negocio de la compañía, que cubre todo el ciclo operativo: cotización → contrato → asignación de personal → registro de horas → salud del proyecto (EVM) → reconocimiento de ingresos, además de CRM, reportes financieros, permisos RBAC y analítica de uso.',
            items: [
              { etiqueta: 'Frontend', texto: 'React 18, TypeScript (strict), Vite, arquitectura hexagonal con bounded contexts, Zod, Vitest.' },
              { etiqueta: 'Backend', texto: 'Node.js, Express y migración progresiva a AWS Lambda serverless en TypeScript; PostgreSQL 16 con SQL puro y migraciones; servidor MCP y funcionalidades de IA con Amazon Bedrock.' },
              { etiqueta: 'Cloud y DevOps', texto: 'AWS CDK, Lambda, EC2, S3, CloudFront, WAF, SES, Secrets Manager; CI/CD con GitHub Actions y SonarQube.' },
              { etiqueta: 'IA en el producto', texto: 'funcionalidades con LLM sobre Amazon Bedrock (asistente de preventa, márgenes sugeridos por IA) y un servidor MCP que expone datos de la plataforma a clientes de IA.' },
            ],
          },
          {
            titulo: 'Ingeniería AI-native con Claude Code',
            intro: 'Más de 500 commits y más de 100 specs entregados con un flujo agéntico que diseñé y uso a diario:',
            items: [
              { etiqueta: 'Pipeline multi-agente', texto: 'un comando propio /pipeline orquesta cuatro subagentes especializados (Spec → Architect → Fullstack → QA), cada uno con contexto limpio, con aprobación humana obligatoria de la spec, un agente de QA escéptico que emite APROBADO/RECHAZADO con reintentos limitados, y commits solo con aprobación explícita.' },
              { etiqueta: 'Desarrollo guiado por specs', texto: 'cada funcionalidad o corrección nace como una spec escrita antes del código, guardada en un Spec Vault accesible por MCP y trazada spec → rama → Conventional Commit.' },
              { etiqueta: 'Ingeniería de contexto', texto: 'creé más de 10 skills reutilizables de Claude Code (flujo de specs, perfiles de arquitecto senior para React, Angular, Node.js, FastAPI y Spring Boot, design system, gestión de proyectos) sobre un CLAUDE.md compartido, para que los agentes sigan las convenciones del equipo desde el primer intento.' },
              { etiqueta: 'HTML como interfaz entre personas y agentes', texto: 'planes, specs e instrucciones en HTML interactivo (diagramas, opciones lado a lado, exportación «copiar como prompt») en lugar de Markdown extenso, para que los interesados realmente los lean y aprueben antes de escribir código.' },
              { etiqueta: 'Verificar, no confiar', texto: 'lo que producen los agentes pasa por Vitest, TypeScript estricto, SonarQube y un lint guard del design system y responsive; las sesiones de agentes en paralelo corren aisladas en git worktrees para ramas de release, rollout y hotfix.' },
            ],
          },
        ],
      },
      {
        cargo: 'Líder de Desarrollo',
        empresa: 'Xmaasrt',
        periodo: 'Ago 2024 – Sep 2025',
        lugar: 'Santiago de Cali, Valle del Cauca',
        parrafos: [
          'Responsable de construir el proyecto XTIO desde cero, estructurando todo el proyecto web responsive y móvil. Elegí Flutter por mi experiencia y por la agilidad de desarrollar para varias plataformas con un único código, implementando inyección de dependencias, patrón MVVM y arquitectura limpia.',
          'Para el backend elegí Node.js por sus librerías, compatibles con las necesidades del proyecto, y Docker para facilitar la instalación en distintos equipos, con una arquitectura orientada a microservicios y MVC.',
          'A medida que el proyecto creció y se unieron nuevos colaboradores, asumí el liderazgo del equipo y la asignación de tareas, usando SCRUM y Jira.',
          'La app web se desplegó en AWS con servicios como Fargate, Aurora Serverless, Secrets Manager, API Gateway, S3 y WAF, entre otros, además de Cloudflare para CDN, DNS y protección contra ataques.',
        ],
      },
      {
        cargo: 'Analista de Ingeniería de Software Personalizado',
        empresa: 'Accenture',
        periodo: 'Mar 2024 – Ago 2024',
        lugar: 'Medellín, Antioquia (Remoto)',
        parrafos: [
          'Asignado al proyecto Bancolombia, donde con arquitectura modular desarrollé nuevos componentes, refactoricé, mantuve y probé la librería Showcase que provee widgets de UI/UX a las apps principales, entre ellas la nueva app Mi Bancolombia. La librería está construida 100% en Flutter.',
          'Estimaba los tiempos de desarrollo de mis propias tareas y mantenía actualizados su estado, comentarios y bloqueantes en Azure Planner.',
          'Creábamos pull requests, revisábamos pipelines y hacíamos seguimiento a los despliegues, probando finalmente los componentes en la app de documentación de Showcase.',
          'Por último, migramos la librería de los repositorios de Azure a GitHub, junto con los pipelines de Azure a GitHub Actions, y participé en todas las etapas de ese proceso.',
        ],
      },
      {
        cargo: 'Desarrollador Frontend Flutter (Profesional Independiente)',
        empresa: 'Hipal vive inteligente',
        periodo: 'Nov 2023 – Mar 2024',
        lugar: 'Bogotá, Cundinamarca (Remoto)',
        parrafos: [
          'Desarrollé y mantuve la interfaz de la app móvil y web de Hipal con Flutter, garantizando una UI visualmente atractiva, intuitiva y fácil de usar. Enfoque de desarrollo modular basado en el patrón MVVM.',
        ],
      },
      {
        cargo: 'Desarrollador Web Full Stack (Freelance)',
        empresa: 'Universidad del Pacífico',
        periodo: 'Dic 2022 – Dic 2023',
        lugar: 'Buenaventura, Valle del Cauca',
        parrafos: ['Desarrollo de la aplicación web de Bienestar Institucional con Angular en el frontend y Django en el backend.'],
      },
      {
        cargo: 'Desarrollador Móvil',
        empresa: 'Ecom SAS',
        periodo: 'Ago 2020 – Nov 2023',
        lugar: 'Santiago de Cali, Valle del Cauca',
        parrafos: [
          'Desarrollo Android nativo en Java, resolviendo casos de soporte y nuevos requerimientos del cliente. También estuve a cargo de nuevas funcionalidades, mantenimiento y soporte de aplicaciones B2B y B2C construidas con Dart/Flutter y Laravel en el backend.',
        ],
      },
      {
        cargo: 'Analista de Software',
        empresa: 'Comfandi',
        periodo: 'Jun 2021 – Dic 2021',
        lugar: 'Santiago de Cali, Valle del Cauca',
        parrafos: [
          'Planificación, documentación y desarrollo de soluciones de negocio. Desarrollo full stack con Python, Django, TypeScript, ReactJS y PostgreSQL. Desarrollo ágil con SCRUM y gestión de proyectos con Jira.',
        ],
      },
      {
        cargo: 'Desarrollador Móvil',
        empresa: 'Nestlé de Colombia S.A. (Proyecto Freelance)',
        periodo: 'Nov 2019 – Feb 2020',
        lugar: 'Santiago de Cali, Valle del Cauca',
        parrafos: [
          'Desarrollo de la app móvil «Escuela para jóvenes emprendedores», enfocada en guiar la estructuración de un proyecto mediante la metodología Business Model Canvas. Construida 100% en Flutter.',
        ],
      },
      {
        cargo: 'Practicante de Sistemas',
        empresa: 'Angiografía de Occidente',
        periodo: 'Dic 2019 – Jul 2020',
        lugar: 'Santiago de Cali, Valle del Cauca',
        parrafos: ['Desarrollo web con WordPress, una app móvil relacionada con el COVID-19 en Flutter, soporte técnico y administración de correo electrónico.'],
      },
    ],
    educacion: [
      { titulo: 'Ingeniería de Sistemas', institucion: 'Universidad San Buenaventura de Cali', periodo: '2017 – Presente', lugar: 'Santiago de Cali, Colombia' },
      { titulo: 'Bachiller Técnico', institucion: 'I.E. Liceo Departamental', periodo: 'Ene 2010 – 2016', lugar: 'Santiago de Cali, Colombia' },
    ],
    habilidades: [
      { grupo: 'IA y agentes', items: ['Ingeniería agéntica con Claude Code', 'Subagentes, Skills y MCP', 'Desarrollo guiado por specs', 'Ingeniería de contexto y prompts', 'Funcionalidades con LLM (Amazon Bedrock, Claude API)', 'Evals y control de costo de LLM'] },
      { grupo: 'Web y backend', items: ['React y TypeScript', 'Python y FastAPI', 'Node.js y AWS Serverless (Lambda, CDK)', 'Desarrollo web con Spring y Angular', 'Desarrollo frontend con Angular', 'Gestión avanzada de bases de datos PostgreSQL', 'Modelado y análisis de sistemas de software'] },
      { grupo: 'Móvil', items: ['Apps móviles híbridas con Flutter', 'Apps móviles nativas con Java', 'Apps nativas con Kotlin'] },
      { grupo: 'Herramientas', items: ['Control de versiones con Git', 'CI/CD con GitHub Actions', 'Diseño UI/UX en Figma'] },
    ],
    idiomas: [
      { idioma: 'Español', nivel: 'Nativo' },
      { idioma: 'Inglés', nivel: 'Avanzado' },
    ],
    proyectos: [
      { etiqueta: 'DVPNYX Quoter / FORGE (NYXN)', texto: 'plataforma interna que gestiona todo el ciclo de cotización a ingresos de la compañía, construida con React, TypeScript, Node.js, AWS Lambda y PostgreSQL, y entregada mediante un pipeline multi-agente con Claude Code (spec → arquitectura → implementación → QA).' },
      { etiqueta: '«Escuela para jóvenes emprendedores»', texto: 'app móvil Android construida en Flutter que ayuda a emprendedores a desarrollar su modelo de negocio con la metodología Canvas.' },
      { etiqueta: 'E-commerce B2B en Ecom SAS', texto: 'durante el desarrollo debíamos cumplir estándares ISO de seguridad de la información. Me enorgullece haber contribuido a que la empresa obtuviera esta certificación, con el backend y el frontend que desarrollé aprobando las pruebas requeridas.' },
      { etiqueta: 'Plataforma de bienestar institucional para la Universidad del Pacífico', texto: 'construida con Angular en el frontend, Django en el backend y PostgreSQL como motor de base de datos.' },
    ],
    proyectosPersonales: [
      {
        nombre: 'Orkesta: ERP + CRM multi-tenant con IA',
        rol: 'Proyecto propio · fundador y desarrollador',
        periodo: '2026 – Presente',
        intro:
          'SaaS multi-tenant donde cada negocio obtiene módulos a su medida: el usuario describe lo que necesita en lenguaje natural y la IA arma el módulo (entidades, pantallas y datos) con piezas probadas, sin generar código.',
        items: [
          { etiqueta: 'Backend', texto: 'Python, FastAPI, Pydantic v2, SQLAlchemy 2.0 y Alembic con arquitectura hexagonal; PostgreSQL con Row Level Security para aislar los datos de cada empresa; OAuth con PKCE, refresh tokens rotativos y RBAC; más de 180 tests.' },
          { etiqueta: 'Frontend', texto: 'React, TypeScript y Vite organizado por features; pruebas E2E con Playwright.' },
          { etiqueta: 'Design system propio', texto: 'monorepo (pnpm + Turbo) con tokens, iconos y componentes para React y React Native, documentado en Storybook.' },
          { etiqueta: 'IA en producción', texto: 'generación del metamodelo de cada módulo con Claude Haiku y salida estructurada (JSON Schema), validador propio y cascada de costo (reintento con los errores del validador → escalado a Sonnet) con caché de prompts.' },
          { etiqueta: 'Evals', texto: 'set de pruebas con holdout congelado y rúbrica: 31 de 31 specs válidos al primer intento (100 % en holdout) a US$0,0011 por spec, 45 veces por debajo de la meta; comparado contra un modelo local (qwen3 con Ollama: 87 %).' },
          { etiqueta: 'Gestión', texto: 'plan con EDT, KPIs medibles, puertas de decisión go/no-go y registro de riesgos.' },
        ],
        stack: stackOrkesta,
      },
    ],
    fortalezas: ['Comunicación efectiva', 'Resolución de problemas', 'Pensamiento crítico', 'Creatividad', 'Gestión del tiempo', 'Gestión de proyectos', 'Adaptabilidad y aprendizaje continuo'],
  },
  en: {
    nombre: 'Andres Camilo Cortes Velasquez',
    titular: 'Full Stack Software Engineer · AI-Native / Agentic Development',
    ubicacion: 'Santiago de Cali, Colombia',
    resumen:
      'Full stack engineer with 6+ years shipping web, mobile and cloud products (React, Node.js, Flutter, AWS). I build AI-native: agentic workflows with Claude Code where specs come first, specialized subagents do the work, automated checks verify it and a human approves every step that matters, shipping faster without lowering the quality bar.',
    perfil:
      'Systems Engineer focused on software development, databases and relational data modeling. Quick to pick up new languages, architectures and AI tooling, a team player who communicates clearly in writing and verbally, and motivated by hard problems.',
    enlaces,
    experiencia: [
      {
        cargo: 'Full Stack Developer (Semi Senior)',
        empresa: 'NYXN (formerly Double V Partners)',
        periodo: 'Sep 2025 – Present',
        lugar: 'Santiago de Cali, Valle del Cauca',
        parrafos: [
          'Full stack development for client projects: hybrid mobile apps with Flutter, web apps with Angular and backend services with .NET. Took over a legacy native Android (Java) app, refactored and optimized it, and on my own initiative migrated it to Flutter so it could reach iOS.',
        ],
        bloques: [
          {
            titulo: 'DVPNYX Quoter / FORGE (Apr 2026 – Present)',
            intro:
              "Core developer of the company's internal business platform, which covers the full operating cycle: quotation → contract → staffing → time tracking → project health (EVM) → revenue recognition, plus CRM, financial reports, RBAC permissions and usage analytics.",
            items: [
              { etiqueta: 'Frontend', texto: 'React 18, TypeScript (strict), Vite, hexagonal architecture with bounded contexts, Zod, Vitest.' },
              { etiqueta: 'Backend', texto: 'Node.js, Express and progressive migration to AWS Lambda serverless in TypeScript; PostgreSQL 16 with raw SQL and migrations; MCP server and AI features with Amazon Bedrock.' },
              { etiqueta: 'Cloud & DevOps', texto: 'AWS CDK, Lambda, EC2, S3, CloudFront, WAF, SES, Secrets Manager; CI/CD with GitHub Actions and SonarQube.' },
              { etiqueta: 'AI in the product', texto: 'LLM-powered features on Amazon Bedrock (presales assistant, AI-suggested margins) and an MCP server that exposes platform data to AI clients.' },
            ],
          },
          {
            titulo: 'AI-native engineering with Claude Code',
            intro: '500+ commits and 100+ specs shipped through an agentic workflow I designed and run daily:',
            items: [
              { etiqueta: 'Multi-agent pipeline', texto: 'a custom /pipeline command orchestrates four specialized subagents (Spec → Architect → Fullstack → QA), each starting from a clean context, with a mandatory human approval gate on the spec, a skeptical QA agent that returns APPROVED/REJECTED with bounded retries, and commits only after explicit sign-off.' },
              { etiqueta: 'Spec-driven development', texto: 'every feature or fix starts as a spec written before any code, stored in a Spec Vault reached through MCP and traced spec → branch → Conventional Commit.' },
              { etiqueta: 'Context engineering', texto: 'authored 10+ reusable Claude Code skills (spec workflow, senior architect profiles for React, Angular, Node.js, FastAPI and Spring Boot, design system, project management) on top of a shared CLAUDE.md, so agents follow team conventions on the first try.' },
              { etiqueta: 'HTML as the human–agent interface', texto: 'plans, specs and instructions written as interactive HTML (diagrams, side-by-side options, “copy as prompt” export) instead of long Markdown, so stakeholders actually read and approve them before code is written.' },
              { etiqueta: 'Verify, don’t trust', texto: 'agent output is gated by Vitest, strict TypeScript, SonarQube and a design-system/responsive lint guard; parallel agent sessions run isolated in git worktrees across release, rollout and hotfix branches.' },
            ],
          },
        ],
      },
      {
        cargo: 'Development Lead',
        empresa: 'Xmaasrt',
        periodo: 'Aug 2024 – Sep 2025',
        lugar: 'Santiago de Cali, Valle del Cauca',
        parrafos: [
          'Responsible for building the XTIO project from scratch, structuring the entire responsive web and mobile project. I chose Flutter for my experience with it and for the development speed across platforms with a single codebase, implementing dependency injection, the MVVM pattern and clean architecture.',
          'For the backend I chose Node.js for its libraries that fit the project needs, and Docker for easy setup across teams, with a microservices and MVC oriented architecture.',
          'As the project grew and new collaborators joined, I was put in charge of leading the team and assigning tasks, using SCRUM and Jira.',
          'The web app was deployed on AWS using services such as Fargate, Aurora Serverless, Secrets Manager, API Gateway, S3 and WAF, among others, plus Cloudflare for CDN, DNS and attack protection.',
        ],
      },
      {
        cargo: 'Custom Software Engineering Analyst',
        empresa: 'Accenture',
        periodo: 'Mar 2024 – Aug 2024',
        lugar: 'Medellín, Antioquia (Remote)',
        parrafos: [
          'Assigned to the Bancolombia project, where, using a modular architecture, I developed new components, refactored, maintained and tested the Showcase library that provides UI/UX widgets to the main apps, including the new Mi Bancolombia app. The library is built 100% in Flutter.',
          'I estimated development times for my own tasks and kept their status, comments and blockers up to date in Azure Planner.',
          'We created pull requests, reviewed pipelines and followed up on deployments, finally testing the components in the Showcase documentation app.',
          'Finally, we migrated the library from Azure repositories to GitHub, along with the Azure pipelines to GitHub Actions, and I took part in every stage of that process.',
        ],
      },
      {
        cargo: 'Flutter Frontend Developer (Independent Contractor)',
        empresa: 'Hipal vive inteligente',
        periodo: 'Nov 2023 – Mar 2024',
        lugar: 'Bogotá, Cundinamarca (Remote)',
        parrafos: [
          'Developed and maintained the interface of the Hipal mobile and web app using Flutter, ensuring the UI was visually appealing, intuitive and easy to use. Modular development approach based on the MVVM pattern.',
        ],
      },
      {
        cargo: 'Full Stack Web Developer (Freelance)',
        empresa: 'Universidad del Pacífico',
        periodo: 'Dec 2022 – Dec 2023',
        lugar: 'Buenaventura, Valle del Cauca',
        parrafos: ['Development of the Institutional Wellbeing web application using Angular on the frontend and Django on the backend.'],
      },
      {
        cargo: 'Mobile Developer',
        empresa: 'Ecom SAS',
        periodo: 'Aug 2020 – Nov 2023',
        lugar: 'Santiago de Cali, Valle del Cauca',
        parrafos: [
          'Native Android development in Java, resolving support cases and new client requirements. I was also in charge of new features, maintenance and support of B2B and B2C applications built with Dart/Flutter and Laravel on the backend.',
        ],
      },
      {
        cargo: 'Software Analyst',
        empresa: 'Comfandi',
        periodo: 'Jun 2021 – Dec 2021',
        lugar: 'Santiago de Cali, Valle del Cauca',
        parrafos: [
          'Planning, documentation and development of business solutions. Full stack development using Python, Django, TypeScript, ReactJS and PostgreSQL. Agile development with SCRUM and project management with Jira.',
        ],
      },
      {
        cargo: 'Mobile Developer',
        empresa: 'Nestlé de Colombia S.A. (Freelance Project)',
        periodo: 'Nov 2019 – Feb 2020',
        lugar: 'Santiago de Cali, Valle del Cauca',
        parrafos: [
          'Development of the mobile app “School for Young Entrepreneurs”, focused on guiding the structuring of a project through the Business Model Canvas methodology. Built 100% in Flutter.',
        ],
      },
      {
        cargo: 'IT Intern',
        empresa: 'Angiografía de Occidente',
        periodo: 'Dec 2019 – Jul 2020',
        lugar: 'Santiago de Cali, Valle del Cauca',
        parrafos: ['Web development with WordPress, a COVID-19 related mobile app with Flutter, technical support and email administration.'],
      },
    ],
    educacion: [
      { titulo: 'Systems Engineering', institucion: 'Universidad San Buenaventura de Cali', periodo: '2017 – Present', lugar: 'Santiago de Cali, Colombia' },
      { titulo: 'Technical High School Diploma', institucion: 'I.E. Liceo Departamental', periodo: 'Jan 2010 – 2016', lugar: 'Santiago de Cali, Colombia' },
    ],
    habilidades: [
      { grupo: 'AI & agents', items: ['Agentic engineering with Claude Code', 'Subagents, Skills & MCP', 'Spec-driven development', 'Context & prompt engineering', 'LLM features (Amazon Bedrock, Claude API)', 'LLM evals & cost control'] },
      { grupo: 'Web & backend', items: ['React & TypeScript', 'Python & FastAPI', 'Node.js & AWS Serverless (Lambda, CDK)', 'Web application development with Spring and Angular', 'Angular frontend development', 'Advanced PostgreSQL database management', 'Software systems modeling and analysis'] },
      { grupo: 'Mobile', items: ['Hybrid mobile apps with Flutter', 'Native mobile apps with Java', 'Native apps with Kotlin'] },
      { grupo: 'Tools', items: ['Git version control', 'CI/CD with GitHub Actions', 'Figma UI/UX design'] },
    ],
    idiomas: [
      { idioma: 'Spanish', nivel: 'Native' },
      { idioma: 'English', nivel: 'Advanced' },
    ],
    proyectos: [
      { etiqueta: 'DVPNYX Quoter / FORGE (NYXN)', texto: 'internal platform that manages the full quote-to-revenue cycle for the company, built with React, TypeScript, Node.js, AWS Lambda and PostgreSQL, and delivered through a Claude Code multi-agent pipeline (spec → architecture → implementation → QA).' },
      { etiqueta: '“School for Young Entrepreneurs”', texto: 'Android mobile app built in Flutter that helps entrepreneurs develop their business model through the Canvas methodology.' },
      { etiqueta: 'B2B e-commerce at Ecom SAS', texto: 'during development we had to comply with ISO information security standards. I am proud to have contributed to the company obtaining this certification, with the backend and frontend I developed passing the required tests.' },
      { etiqueta: 'Institutional wellbeing platform for Universidad del Pacífico', texto: 'built with Angular on the frontend, Django on the backend and PostgreSQL as the database engine.' },
    ],
    proyectosPersonales: [
      {
        nombre: 'Orkesta: AI-powered multi-tenant ERP + CRM',
        rol: 'Personal project · founder and developer',
        periodo: '2026 – Present',
        intro:
          'Multi-tenant SaaS where every business gets tailored modules: the user describes what they need in natural language and AI assembles the module (entities, screens and data) from proven building blocks, without generating code.',
        items: [
          { etiqueta: 'Backend', texto: 'Python, FastAPI, Pydantic v2, SQLAlchemy 2.0 and Alembic with hexagonal architecture; PostgreSQL Row Level Security to isolate each company’s data; OAuth with PKCE, rotating refresh tokens and RBAC; 180+ tests.' },
          { etiqueta: 'Frontend', texto: 'feature-first React, TypeScript and Vite; end-to-end tests with Playwright.' },
          { etiqueta: 'Own design system', texto: 'monorepo (pnpm + Turbo) with tokens, icons and components for React and React Native, documented in Storybook.' },
          { etiqueta: 'AI in production', texto: 'each module’s metamodel is generated with Claude Haiku using structured outputs (JSON Schema), a custom validator and a cost cascade (retry with the validator’s errors → escalate to Sonnet) with prompt caching.' },
          { etiqueta: 'Evals', texto: 'test set with a frozen holdout and a rubric: 31 of 31 specs valid on the first try (100% on holdout) at US$0.0011 per spec, 45× below target; benchmarked against a local model (qwen3 on Ollama: 87%).' },
          { etiqueta: 'Management', texto: 'plan with a WBS, measurable KPIs, go/no-go decision gates and a risk register.' },
        ],
        stack: stackOrkesta,
      },
    ],
    fortalezas: ['Effective communication', 'Problem solving', 'Critical thinking', 'Creativity', 'Time management', 'Project management', 'Adaptability and continuous learning'],
  },
};
