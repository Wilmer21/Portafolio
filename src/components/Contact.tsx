import { profile } from "@/data/profile";

const contactLinks = [
  {
    icon: "📧",
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: "📱",
    label: "Teléfono",
    value: profile.phone,
    href: profile.phoneHref,
  },
  {
    icon: "💼",
    label: "LinkedIn",
    value: profile.linkedinLabel,
    href: profile.linkedin,
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: profile.github.replace("https://", ""),
    href: profile.github,
  },
];

export default function Contact() {
  return (
    <section id="contacto" className="section-padding">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">
            Hablemos
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            <span className="gradient-text">Contacto</span>
          </h2>
          <p className="text-slate-400 mt-4 text-lg">
            ¿Tienes un proyecto o una oportunidad en mente? Escríbeme y
            conversamos.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {contactLinks.map((link) => {
            const external = link.href.startsWith("http");
            return (
              <a
                key={link.label}
                href={link.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="glass-card p-5 flex items-center gap-4 hover:border-primary/50 transition-all duration-200 hover:-translate-y-0.5 group"
              >
                <span className="text-3xl" aria-hidden="true">
                  {link.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400 font-mono uppercase tracking-wider">
                    {link.label}
                  </p>
                  <p className="text-slate-300 group-hover:text-white font-medium transition-colors truncate">
                    {link.value}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        <div className="text-center">
          <a
            href={`mailto:${profile.email}`}
            className="inline-block px-10 py-4 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 text-lg"
          >
            Enviarme un mensaje <span aria-hidden="true">🚀</span>
          </a>
        </div>
      </div>
    </section>
  );
}
