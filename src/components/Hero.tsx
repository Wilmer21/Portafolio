import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden"
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center animate-fade-in">
        <p className="font-mono text-primary text-sm md:text-base mb-4 tracking-widest uppercase">
          ¡Hola, mundo! 👋 Soy
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          <span className="gradient-text">{profile.name}</span>
        </h1>

        <h2 className="text-2xl md:text-3xl font-semibold text-slate-300 mb-6">
          Ingeniero de Software{" "}
          <span className="text-accent font-mono">Full Stack</span>
        </h2>

        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-4 leading-relaxed">
          {profile.tagline}
        </p>
        <p className="text-slate-400 text-sm font-mono mb-10">
          <span aria-hidden="true">📍</span> {profile.location}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#proyectos"
            className="px-8 py-3.5 bg-primary hover:bg-primary/80 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5"
          >
            Ver proyectos
          </a>
          <a
            href="#contacto"
            className="px-8 py-3.5 border border-slate-600 hover:border-primary text-slate-300 hover:text-white font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5"
          >
            Contactarme
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float hidden sm:block"
      >
        <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
