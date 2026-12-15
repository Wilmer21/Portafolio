// Datos personales y profesionales del portafolio.
// Fuente: hojas de vida 2026 (HV general y versión Full Stack).

export const profile = {
  name: "Wilmer Olarte",
  fullName: "Wilmer Estick Olarte Melo",
  role: "Ingeniero de Software Full Stack",
  location: "Bogotá, Colombia",
  email: "hachikoestick87@gmail.com",
  phone: "+57 311 5170002",
  phoneHref: "tel:+573115170002",
  linkedin: "https://www.linkedin.com/in/wilmer-o-35a7a61a2/",
  linkedinLabel: "linkedin.com/in/wilmer-o-35a7a61a2",
  github: "https://github.com/Wilmer2107",
  tagline:
    "Construyo aplicaciones web escalables con React, Next.js, Node.js y .NET, con foco en arquitectura, rendimiento y desarrollo seguro.",
  summary: [
    "Ingeniero de Software Full Stack con más de 4 años de experiencia desarrollando aplicaciones web escalables con React, Next.js, Node.js, TypeScript y .NET. Trabajo en arquitectura de sistemas, APIs REST, microservicios y micro-frontends, con atención especial al rendimiento.",
    "Tengo una especialización en Seguridad de la Información, que aplico en el día a día con prácticas de Secure Coding en ecosistemas financieros y de medios. Me gusta resolver problemas complejos, colaborar en equipos ágiles y uso herramientas de IA asistida para entregar valor más rápido.",
  ],
} as const;

export const stats = [
  { value: "4+", label: "Años de experiencia" },
  { value: "6", label: "Proyectos destacados" },
  { value: "2025", label: "Especialista en Seguridad de la Información" },
] as const;

export type SkillCategory = {
  category: string;
  icon: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Lenguajes",
    icon: "💻",
    skills: ["JavaScript", "TypeScript", "C#", "PHP", "SQL", "Visual Basic"],
  },
  {
    category: "Frontend",
    icon: "🎨",
    skills: [
      "React",
      "Next.js",
      "Vue.js",
      "Micro-frontends",
      "Material UI",
      "Bootstrap",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    skills: [
      "Node.js",
      ".NET / C#",
      "Microservicios",
      "APIs REST",
      "GraphQL",
      "Express",
      "Loopback 4",
      "Laravel",
      "Yii2",
      "Drupal",
    ],
  },
  {
    category: "Bases de datos",
    icon: "🗄️",
    skills: [
      "SQL Server",
      "PostgreSQL",
      "MySQL",
      "Diseño de esquemas",
      "Optimización de consultas",
    ],
  },
  {
    category: "DevOps y Cloud",
    icon: "☁️",
    skills: [
      "Git / GitHub",
      "Docker",
      "Jenkins",
      "CI/CD",
      "Microsoft Azure",
      "Vercel",
      "Netlify",
      "AWS (básico)",
      "Postman / Insomnia",
    ],
  },
  {
    category: "Prácticas",
    icon: "🛡️",
    skills: [
      "Secure Coding",
      "JWT / OAuth",
      "Clean Code",
      "SOLID",
      "Pruebas unitarias (Jest)",
      "Scrum",
      "IA asistida (Claude Code)",
    ],
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  note?: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: "Ingeniero de Proyectos Senior",
    company: "Editorial El Tiempo",
    period: "Feb 2022 – Presente",
    highlights: [
      "Desarrollo end-to-end de los productos digitales Condolencias y Edictos, que diversificaron la oferta comercial y abrieron nuevas líneas de ingresos.",
      "Desarrollo de plataformas web de alto tráfico para uno de los medios de comunicación más importantes de Colombia.",
      "Optimizaciones de código y arquitectura que mejoraron el rendimiento en áreas de acceso restringido.",
      "Automatización de procesos operativos manuales con Drupal (PHP) e integración de sistemas internos y de terceros.",
      "Despliegue continuo con Jenkins y aplicación de Secure Coding en el ciclo de desarrollo.",
    ],
    stack: ["Drupal", "PHP", "React", "Next.js", "SQL", "Jenkins"],
  },
  {
    role: "Desarrollador Full Stack",
    company: "KinPOS",
    period: "Ago 2023 – Presente",
    note: "Proyecto paralelo",
    highlights: [
      "Migración de un sistema monolítico legacy en ASP.NET hacia una arquitectura desacoplada con React/Next.js en el frontend y C# en el backend.",
      "Diseño e implementación de módulos independientes con microservicios y micro-frontends, aislando dominios lógicos.",
      "Rediseño completo de interfaces con IA asistida (Claude Code), acelerando la entrega.",
      "Integración y configuración de servicios en Microsoft Azure e integración segura de APIs de pago.",
      "Interfaces responsivas y accesibles para sistemas de punto de venta, con foco en rendimiento.",
    ],
    stack: ["C#", ".NET", "React", "Next.js", "TypeScript", "SQL Server", "Azure"],
  },
  {
    role: "Desarrollador PHP",
    company: "Intevo SAS",
    period: "Sep 2021 – Ene 2022",
    highlights: [
      "Módulos backend en PHP (Laravel/Yii2) para sistemas empresariales de gestión.",
      "Modelos de datos relacionales y lógica de negocio.",
      "Integración de APIs de terceros (SMS, email, geolocalización) para automatizar procesos.",
      "Migraciones de bases de datos y optimización de consultas existentes.",
    ],
    stack: ["PHP", "Laravel", "Yii2", "MySQL"],
  },
  {
    role: "Desarrollador Web / Auxiliar IT",
    company: "Segurex",
    period: "Feb 2020 – Ago 2021",
    highlights: [
      "Soluciones web internas en PHP y JavaScript que redujeron los tiempos de proceso.",
      "Soporte técnico de nivel 1 y 2.",
      "Administración de servidores Windows/Linux y bases de datos SQL Server.",
      "Políticas de seguridad básicas y backups automatizados.",
    ],
    stack: ["PHP", "JavaScript", "SQL Server", "Windows Server", "Linux"],
  },
];

export type Education = {
  title: string;
  institution: string;
  year: string;
};

export const education: Education[] = [
  {
    title: "Especialización en Seguridad de la Información",
    institution: "Universidad Sergio Arboleda",
    year: "2025",
  },
  {
    title: "Ingeniería de Sistemas",
    institution: "Corporación Unificada Nacional (CUN)",
    year: "2023",
  },
  {
    title: "Gerencia de Proyectos alineados con PMI",
    institution: "Corporación Unificada Nacional (CUN)",
    year: "2022",
  },
  {
    title: "Full Stack Developer Bootcamp",
    institution: "SoyHenry",
    year: "2021",
  },
  {
    title: "Tecnólogo en Análisis y Desarrollo de Sistemas de Información",
    institution: "SENA",
    year: "2019",
  },
];

export const languages = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "Intermedio (B1) – Técnico" },
] as const;
