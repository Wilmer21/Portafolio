const contactLinks = [
  {
    icon: "📧",
    label: "Email",
    value: "tu@email.com",
    href: "mailto:tu@email.com",
  },
  {
    icon: "💼",
    label: "LinkedIn",
    value: "linkedin.com/in/tuusuario",
    href: "https://linkedin.com/in/tuusuario",
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: "github.com/tuusuario",
    href: "https://github.com/tuusuario",
  },
  {
    icon: "🐦",
    label: "Twitter / X",
    value: "@tuusuario",
    href: "https://twitter.com/tuusuario",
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
            ¿Tienes un proyecto en mente o simplemente quieres charlar? ¡No
            dudes en escribirme!
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="glass-card p-5 flex items-center gap-4 hover:border-primary/50 transition-all duration-200 hover:-translate-y-0.5 group"
            >
              <span className="text-3xl">{link.icon}</span>
              <div>
                <p className="text-xs text-slate-500 font-mono uppercase tracking-wider">
                  {link.label}
                </p>
                <p className="text-slate-300 group-hover:text-white font-medium transition-colors">
                  {link.value}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center">
          <a
            href="mailto:tu@email.com"
            className="inline-block px-10 py-4 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 text-lg"
          >
            Enviarme un mensaje 🚀
          </a>
        </div>
      </div>
    </section>
  );
}
