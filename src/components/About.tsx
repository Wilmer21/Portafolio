const stats = [
  { value: "2+", label: "Años de experiencia" },
  { value: "20+", label: "Proyectos completados" },
  { value: "10+", label: "Tecnologías dominadas" },
];

export default function About() {
  return (
    <section id="sobre-mi" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">
            Quién soy
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Sobre <span className="gradient-text">mí</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Avatar / image placeholder */}
          <div className="flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent rounded-2xl rotate-6 opacity-30" />
              <div className="relative glass-card w-full h-full flex items-center justify-center">
                <span className="text-8xl">👨‍💻</span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-6">
            <p className="text-slate-300 text-lg leading-relaxed">
              Soy un desarrollador web apasionado por crear soluciones elegantes
              a problemas complejos. Me especializo en tecnologías modernas del
              ecosistema JavaScript, tanto en frontend como en backend.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Cuando no estoy programando, me gusta explorar nuevas tecnologías,
              contribuir a proyectos open source y aprender constantemente para
              mantenerme al día con las tendencias del desarrollo web.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4">
              {stats.map((stat) => (
                <div key={stat.label} className="glass-card p-4 text-center">
                  <p className="text-3xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-slate-400 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 bg-dark-card border border-slate-600 hover:border-primary text-slate-300 hover:text-white rounded-xl transition-all duration-200 font-medium"
            >
              <span>📄</span> Descargar CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
