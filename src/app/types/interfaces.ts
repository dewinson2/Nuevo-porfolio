// Contenido del portfolio. Fuente de verdad: el CV (dewinson.dev/CV-Dewinson-Cruz.pdf).
// Si cambias algo aquí, cámbialo también en el CV para que ambos digan lo mismo.

export const PROFILE = {
  name: 'Dewinson Cruz',
  role: 'Frontend Engineer (Angular) · Full Stack con NestJS',
  location: 'Santo Domingo, República Dominicana',
  email: 'dewinson12@gmail.com',
  whatsapp: 'https://api.whatsapp.com/send?phone=18298423136&text=Hola%20Dewinson%2C%20vi%20tu%20portfolio',
  linkedin: 'https://www.linkedin.com/in/dewinson-manuel-cruz-familia-7685682a1',
  github: 'https://github.com/dewinsonbusiness',
  cv: 'CV-Dewinson-Cruz.pdf',
};

/** Empecé profesionalmente en enero de 2023; los años se calculan solos. */
const CAREER_START = new Date(2023, 0, 1);
const monthsOfExperience =
  (new Date().getFullYear() - CAREER_START.getFullYear()) * 12 + (new Date().getMonth() - CAREER_START.getMonth());
export const YEARS_OF_EXPERIENCE = Math.round(monthsOfExperience / 12);

export interface Highlight {
  value: string;
  label: string;
}

export const HIGHLIGHTS: Highlight[] = [
  { value: `${YEARS_OF_EXPERIENCE} años`, label: 'construyendo apps empresariales con Angular' },
  { value: 'SaaS propio', label: 'en producción con un cliente que paga' },
  { value: 'Open source', label: 'PRs aceptados en Optimus UI (fork de PrimeNG)' },
];

export interface Category {
  id: number;
  name: string;
}

export interface Card {
  id: number;
  title: string;
  subtitle?: string;
  description: string;
  highlights?: string[];
  imageUrl?: string;
  previewUrl?: string;
  githubUrl?: string;
  /** Texto que aparece cuando el código no es público, p. ej. "Código privado · demo bajo solicitud". */
  note?: string;
  featured?: boolean;
  category: Category[];
}

export interface experience {
  id: number;
  position: string;
  company: string;
  type?: string;
  startDate: string;
  endDate: string;
  description: string;
  bullets?: string[];
  stack?: string[];
  url?: string;
}

export const experiences: experience[] = [
  {
    id: 1,
    position: 'Ingeniero Frontend (Angular)',
    company: 'Sildra Group',
    startDate: 'Julio 2025',
    endDate: 'Presente',
    description: 'Lidero el desarrollo frontend de una plataforma ERP/contabilidad SaaS para empresas.',
    bullets: [
      'Diseño la arquitectura del cliente con Angular, Signals, RxJS y librerías compartidas en Nx Monorepo, para que los módulos crezcan sin duplicar código.',
      'Construyo y mantengo una librería de componentes reutilizables sobre PrimeNG que da consistencia visual a toda la plataforma.',
      'Implementé autenticación y control de acceso con Keycloak, OAuth2, JWT y RBAC, caché offline con IndexedDB y notificaciones en tiempo real.',
      'Colaboro en CI/CD con Azure Pipelines y en despliegues con Docker y Kubernetes.',
    ],
    stack: ['Angular', 'Signals', 'RxJS', 'Nx', 'PrimeNG', 'Keycloak', 'Azure Pipelines'],
  },
  {
    id: 2,
    position: 'Desarrollador Frontend',
    company: 'Freelance',
    startDate: 'Enero 2023',
    endDate: 'Julio 2025',
    description: 'Aplicaciones web, dashboards y soluciones SaaS para empresas y clientes independientes.',
    bullets: [
      'Gestioné proyectos completos: levantamiento de requisitos, desarrollo, despliegue y mantenimiento.',
      'Mejoré el rendimiento con lazy loading, estrategias de caché y arquitectura modular.',
    ],
    stack: ['Angular', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 3,
    position: 'Desarrollador Frontend',
    company: 'No Country',
    type: 'Simulación laboral remota',
    startDate: 'Agosto 2024',
    endDate: 'Febrero 2025',
    description: 'Funcionalidades para productos de educación, FinTech e IA en equipos ágiles con diseñadores, PMs y desarrolladores backend.',
    stack: ['Angular', 'React', 'Next.js'],
  },
];

export const Cards: Card[] = [
  {
    id: 1,
    title: 'Restaurant SaaS',
    subtitle: 'Creador y desarrollador full stack · En producción',
    description: 'Plataforma multiempresa y multisucursal para restaurantes, en producción con un cliente que paga suscripción.',
    highlights: [
      'Caja POS con turnos y arqueo, pantalla de cocina, menú por QR, facturación con NCF e ITBIS, inventario y contabilidad.',
      'Aislamiento automático de datos por empresa en todas las consultas (AsyncLocalStorage + extensión de Prisma) y roles con permisos personalizables.',
      'Campos personalizados por empresa en JSONB, validados con esquemas Zod generados en tiempo de ejecución.',
      'Dinero en centavos enteros, API documentada con Swagger y 121 pruebas de integración (aislamiento, POS, facturación).',
    ],
    note: 'Código privado (cliente real) · demo bajo solicitud',
    featured: true,
    category: [
      { id: 1, name: 'Angular 21' },
      { id: 2, name: 'Node.js' },
      { id: 3, name: 'Express' },
      { id: 4, name: 'Prisma' },
      { id: 5, name: 'PostgreSQL' },
    ],
  },
  {
    id: 2,
    title: 'Envia RD',
    subtitle: 'API de courier y envíos',
    description: 'Backend para casilleros, recepción de paquetes, tracking en tiempo real, cotización, facturación con NCF y aduanas.',
    highlights: [
      'Monolito modular con DDD y Clean Architecture: 7 bounded contexts comunicados por eventos de dominio.',
      'Puertos y adaptadores para DGII, DGA y las pasarelas Azul y CardNet.',
    ],
    githubUrl: 'https://github.com/dewinsonbusiness/Envia-RD',
    category: [
      { id: 1, name: 'NestJS' },
      { id: 2, name: 'Prisma' },
      { id: 3, name: 'PostgreSQL' },
      { id: 4, name: 'DDD' },
    ],
  },
  {
    id: 3,
    title: 'Optimus UI',
    subtitle: 'Contribuidor open source',
    description: 'Pull requests aceptados en Optimus UI, el fork comunitario de PrimeNG con licencia MIT (más de 700 estrellas en GitHub).',
    githubUrl: 'https://github.com/openng-org/optimus-ui',
    category: [
      { id: 1, name: 'Angular' },
      { id: 2, name: 'TypeScript' },
    ],
  },
  {
    id: 7,
    title: 'CxC Colmado',
    subtitle: 'Full stack · Cuentas por cobrar',
    description: 'App para llevar el fiado de un colmado: el colmadero registra cargos y abonos, y cada cliente entra con su cuenta a ver su deuda.',
    highlights: [
      'Dos roles con JWT (colmadero y cliente); cada cliente solo ve su propia cuenta.',
      'Reportes de total por cobrar, cobrado del día y del mes, y mayores deudores.',
    ],
    note: 'Código privado · demo bajo solicitud',
    category: [
      { id: 1, name: 'Angular 20' },
      { id: 2, name: 'Signals' },
      { id: 3, name: 'Express' },
      { id: 4, name: 'SQLite' },
    ],
  },
  {
    id: 4,
    title: 'Angular Editor',
    subtitle: 'Editor de código de escritorio',
    description: 'Editor ultraligero para proyectos Angular con soporte LSP, terminal integrada y panel para ejecutar ng serve.',
    githubUrl: 'https://github.com/dewinsonbusiness/angular-editor',
    category: [
      { id: 1, name: 'Tauri' },
      { id: 2, name: 'TypeScript' },
      { id: 3, name: 'CodeMirror' },
    ],
  },
  {
    id: 5,
    title: 'JSON Viewer',
    subtitle: 'Herramienta web',
    description: 'Visualiza, formatea y compara JSON. Convierte entre JSON, XML y CSV, con modo comparador y tema claro/oscuro.',
    imageUrl: 'p2.png',
    previewUrl: 'https://jsonviewer.dewinson.dev',
    githubUrl: 'https://github.com/dewinsonbusiness/JSON-VIEWER',
    category: [
      { id: 1, name: 'Next.js' },
      { id: 2, name: 'TypeScript' },
      { id: 3, name: 'Tailwind CSS' },
    ],
  },
  {
    id: 8,
    title: 'Escaque 64',
    subtitle: 'Sitio web · club de ajedrez',
    description: 'Sitio para un club de ajedrez local con torneos, eventos, noticias, sección para niños y donaciones, con tema claro/oscuro.',
    note: 'Código privado',
    category: [
      { id: 1, name: 'Next.js 16' },
      { id: 2, name: 'React 19' },
      { id: 3, name: 'Tailwind CSS' },
    ],
  },
  {
    id: 6,
    title: 'PlayClass',
    subtitle: 'No Country · trabajo en equipo',
    description: 'WebApp de educación interactiva con juegos (sudokus, trivias) y quizzes personalizados generados con IA.',
    imageUrl: 'p1.png',
    githubUrl: 'https://github.com/No-Country-simulation/s21-20-t-webapp',
    category: [
      { id: 1, name: 'React' },
      { id: 2, name: 'Tailwind CSS' },
    ],
  },
];

export interface SkillGroup {
  title: string;
  core?: boolean;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    title: 'Frontend (especialidad)',
    core: true,
    items: ['Angular 17–21', 'TypeScript', 'RxJS', 'Signals', 'Standalone components', 'Nx Monorepo', 'PrimeNG', 'Angular Material', 'React', 'Next.js', 'Tailwind CSS', 'IndexedDB'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'NestJS', 'Express', 'Prisma', 'PostgreSQL', 'APIs REST', 'WebSockets', 'JWT', 'OAuth2', 'Keycloak', 'Zod', 'Swagger/OpenAPI'],
  },
  {
    title: 'Arquitectura',
    items: ['DDD', 'Clean Architecture', 'Monolito modular', 'Multi-tenant', 'Librerías compartidas', 'RBAC'],
  },
  {
    title: 'DevOps y herramientas',
    items: ['Git', 'Docker', 'Azure Pipelines', 'Kubernetes (nivel usuario)', 'Render', 'Tauri'],
  },
];
