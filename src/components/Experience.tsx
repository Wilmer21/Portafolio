import { experience, education, languages } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experiencia" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">
            Trayectoria
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Experiencia <span className="gradient-text">profesional</span>
          </h2>
        </div>

        <ol className="relative border-l border-slate-700 ml-3 md:ml-0 space-y-10">
          {experience.map((job) => (
            <li key={`${job.company}-${job.role}`} className="pl-8 relative">
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-2 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-primary to-accent ring-4 ring-dark"
              />
              <div className="glass-card p-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{job.role}</h3>
                    <p className="text-accent font-medium">
                      {job.company}
                      {job.note && (
                        <span className="ml-2 text-xs text-slate-400 font-normal">
                          ({job.note})
                        </span>
                      )}
                    </p>
                  </div>
                  <p className="font-mono text-sm text-slate-400 whitespace-nowrap">
                    {job.period}
                  </p>
                </div>
                <ul className="space-y-2 mb-5">
                  {job.highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-slate-300 leading-relaxed">
                      <span aria-hidden="true" className="text-primary mt-1.5 text-xs">
                        ▹
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <ul className="flex flex-wrap gap-2" aria-label="Tecnologías">
                  {job.stack.map((tech) => (
                    <li
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono rounded-lg bg-primary/10 text-primary border border-primary/20"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="md:col-span-2 glass-card p-6">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
              <span aria-hidden="true">🎓</span> Formación académica
            </h3>
            <ul className="space-y-4">
              {education.map((edu) => (
                <li
                  key={edu.title}
                  className="flex items-start justify-between gap-4 border-b border-slate-700/50 pb-4 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="text-slate-200 font-medium">{edu.title}</p>
                    <p className="text-slate-400 text-sm">{edu.institution}</p>
                  </div>
                  <span className="font-mono text-sm text-accent shrink-0">{edu.year}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
              <span aria-hidden="true">🌎</span> Idiomas
            </h3>
            <ul className="space-y-4">
              {languages.map((lang) => (
                <li key={lang.name}>
                  <p className="text-slate-200 font-medium">{lang.name}</p>
                  <p className="text-slate-400 text-sm">{lang.level}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
