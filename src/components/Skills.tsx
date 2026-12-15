import { skillCategories } from "@/data/profile";

export default function Skills() {
  return (
    <section id="habilidades" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">
            Lo que sé hacer
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Mis <span className="gradient-text">habilidades</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat) => (
            <div key={cat.category} className="glass-card p-6">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl" aria-hidden="true">
                  {cat.icon}
                </span>
                <h3 className="text-lg font-semibold text-white">{cat.category}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <li
                    key={skill}
                    className="px-3 py-1.5 text-sm rounded-lg bg-slate-800/80 text-slate-300 border border-slate-700 hover:border-primary/50 hover:text-white transition-colors"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
