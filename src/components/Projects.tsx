const projects = [
  {
    title: "E-commerce App",
    description:
      "Tienda online completa con carrito de compras, autenticación de usuarios y pasarela de pagos integrada.",
    tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    emoji: "🛒",
    github: "https://github.com/tuusuario/ecommerce",
    demo: "https://ecommerce-demo.vercel.app",
  },
  {
    title: "Task Manager",
    description:
      "Aplicación de gestión de tareas con tablero kanban, drag & drop y colaboración en tiempo real.",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    emoji: "✅",
    github: "https://github.com/tuusuario/task-manager",
    demo: "https://tasks-demo.vercel.app",
  },
  {
    title: "Weather Dashboard",
    description:
      "Dashboard del clima con pronóstico a 7 días, geolocalización y visualizaciones interactivas.",
    tags: ["React", "OpenWeather API", "Chart.js", "Tailwind"],
    emoji: "🌤️",
    github: "https://github.com/tuusuario/weather-app",
    demo: "https://weather-demo.vercel.app",
  },
  {
    title: "Blog Personal",
    description:
      "Blog estático con MDX, modo oscuro, búsqueda y SEO optimizado. Puntuación 100 en Lighthouse.",
    tags: ["Next.js", "MDX", "Tailwind CSS", "Vercel"],
    emoji: "📝",
    github: "https://github.com/tuusuario/blog",
    demo: "https://blog-demo.vercel.app",
  },
  {
    title: "URL Shortener",
    description:
      "Acortador de URLs con estadísticas de clics, QR codes y panel de administración.",
    tags: ["Node.js", "Express", "Redis", "React"],
    emoji: "🔗",
    github: "https://github.com/tuusuario/url-shortener",
    demo: "https://url-demo.vercel.app",
  },
  {
    title: "Chat en Tiempo Real",
    description:
      "Aplicación de chat con salas, mensajes privados, emojis y notificaciones push.",
    tags: ["React", "Socket.io", "Node.js", "JWT"],
    emoji: "💬",
    github: "https://github.com/tuusuario/realtime-chat",
    demo: "https://chat-demo.vercel.app",
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">
            Lo que he construido
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Mis <span className="gradient-text">proyectos</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="glass-card p-6 flex flex-col gap-4 group hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <span className="text-4xl">{project.emoji}</span>
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white transition-colors"
                    aria-label="GitHub"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.298 24 12c0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-accent transition-colors"
                    aria-label="Demo"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                </div>
              </div>

              <h3 className="text-lg font-semibold text-white group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-primary/10 text-primary text-xs rounded-lg font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
