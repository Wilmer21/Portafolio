export type CompanyGroup = "El Tiempo" | "Intevo" | "KinPOS";

export type CompanyFilter = "Todos" | CompanyGroup;

export type ProjectCoverTheme =
  | "condolencias"
  | "edictos"
  | "ads"
  | "intevo"
  | "kinpos-legacy"
  | "kinpos-modular";

export type Project = {
  id: string;
  name: string;
  company: string;
  companyGroup: CompanyGroup;
  period: string;
  shortSummary: string;
  description: string;
  contributions: string[];
  stack: string[];
  emoji: string;
  coverTheme: ProjectCoverTheme;
};

export const companyFilters: readonly CompanyFilter[] = [
  "Todos",
  "El Tiempo",
  "Intevo",
  "KinPOS",
];

export const projects: readonly Project[] = [
  {
    id: "eltiempo-condolencias",
    name: "ElTiempo Condolencias",
    company: "Editorial El Tiempo",
    companyGroup: "El Tiempo",
    period: "2022 - Presente",
    shortSummary:
      "Producto digital desarrollado end-to-end para la publicación de condolencias en línea, que abrió una nueva línea de ingresos.",
    description:
      "Producto digital desarrollado end-to-end para la publicación de condolencias en línea en Editorial El Tiempo. La solución abrió una nueva línea de ingresos y permitió automatizar procesos operativos que anteriormente se realizaban de forma manual.",
    contributions: [
      "Desarrollo end-to-end del producto digital.",
      "Automatización de procesos operativos manuales.",
      "Integración con sistemas internos.",
      "Despliegue continuo con Jenkins.",
      "Aplicación de prácticas de Secure Coding.",
    ],
    stack: ["Drupal", "PHP", "JavaScript", "SQL", "Jenkins"],
    emoji: "🕯️",
    coverTheme: "condolencias",
  },
  {
    id: "eltiempo-edictos",
    name: "ElTiempo Edictos",
    company: "Editorial El Tiempo",
    companyGroup: "El Tiempo",
    period: "2022 - Presente",
    shortSummary:
      "Plataforma para la publicación de edictos y avisos legales en línea, que diversificó la oferta comercial.",
    description:
      "Plataforma web diseñada para la publicación de edictos y avisos legales en línea, ampliando y diversificando la oferta comercial de Editorial El Tiempo con un flujo automatizado y de alto rendimiento.",
    contributions: [
      "Desarrollo end-to-end de la plataforma.",
      "Automatización del flujo de publicación de edictos y avisos legales.",
      "Integración con sistemas internos.",
      "Optimización de rendimiento.",
    ],
    stack: ["Drupal", "PHP", "JavaScript", "SQL", "Jenkins"],
    emoji: "📜",
    coverTheme: "edictos",
  },
  {
    id: "eltiempo-ads",
    name: "ElTiempo Ads",
    company: "Editorial El Tiempo",
    companyGroup: "El Tiempo",
    period: "2022 - Presente",
    shortSummary:
      "Plataforma de pauta publicitaria digital de El Tiempo con integraciones internas y de terceros.",
    description:
      "Plataforma de pauta publicitaria digital de Editorial El Tiempo enfocada en la evolución de funcionalidades web, la integración con plataformas internas y externas y la optimización continua del rendimiento.",
    contributions: [
      "Desarrollo y mantenimiento de funcionalidades web.",
      "Integración con sistemas internos y de terceros mediante APIs REST.",
      "Mejoras continuas de rendimiento.",
    ],
    stack: ["PHP", "JavaScript", "APIs REST", "SQL"],
    emoji: "📣",
    coverTheme: "ads",
  },
  {
    id: "intevo",
    name: "Intevo",
    company: "Intevo SAS",
    companyGroup: "Intevo",
    period: "Sep 2021 - Ene 2022",
    shortSummary:
      "Módulos backend para sistemas empresariales de gestión y seguridad de dispositivos.",
    description:
      "Desarrollo de módulos backend para sistemas empresariales orientados a la gestión y seguridad de dispositivos, fortaleciendo la lógica de negocio, la integración con servicios externos y el desempeño de la base de datos.",
    contributions: [
      "Desarrollo de módulos backend en Laravel y Yii2.",
      "Diseño de modelos de datos relacionales y lógica de negocio.",
      "Integración de APIs de terceros (SMS, email y geolocalización).",
      "Gestión de migraciones y optimización de consultas.",
    ],
    stack: ["PHP", "Laravel", "Yii2", "MySQL"],
    emoji: "🛡️",
    coverTheme: "intevo",
  },
  {
    id: "kinpos-legacy",
    name: "KinPOS Legacy",
    company: "KinPOS",
    companyGroup: "KinPOS",
    period: "2023 - Presente",
    shortSummary:
      "Sistema de punto de venta monolítico en ASP.NET: mantenimiento, análisis del dominio y punto de partida de la migración.",
    description:
      "Sistema de punto de venta monolítico construido en ASP.NET. Comprende el mantenimiento y soporte de las capacidades POS, la integración segura de pagos y el análisis de dominios lógicos como base para la transición hacia una arquitectura moderna.",
    contributions: [
      "Mantenimiento y soporte de funcionalidades de punto de venta (POS).",
      "Análisis de dominios lógicos para su desacoplamiento.",
      "Integración segura de pagos.",
    ],
    stack: ["ASP.NET", "C#", "SQL Server"],
    emoji: "💳",
    coverTheme: "kinpos-legacy",
  },
  {
    id: "kinpos-modular",
    name: "KinPOS Modular",
    company: "KinPOS",
    companyGroup: "KinPOS",
    period: "2023 - Presente",
    shortSummary:
      "Nueva arquitectura desacoplada: microservicios en .NET y micro-frontends en React/Next.js por dominio.",
    description:
      "Evolución hacia una nueva arquitectura desacoplada compuesta por microservicios en .NET y micro-frontends en React y Next.js organizados por dominio, desplegada en Microsoft Azure y desarrollada bajo lineamientos de seguridad orientados a PCI-DSS.",
    contributions: [
      "Migración del monolito a una arquitectura desacoplada.",
      "Diseño de módulos independientes con microservicios y micro-frontends por dominio.",
      "Implementación de servicios en Microsoft Azure.",
      "Rediseño completo de interfaces con IA asistida (Claude Code).",
      "Desarrollo seguro orientado a PCI-DSS.",
    ],
    stack: [
      "C#",
      ".NET",
      "React",
      "Next.js",
      "TypeScript",
      "SQL Server",
      "Azure",
    ],
    emoji: "🧩",
    coverTheme: "kinpos-modular",
  },
];
