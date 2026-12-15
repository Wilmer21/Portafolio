"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  companyFilters,
  projects,
  type CompanyFilter,
  type Project,
  type ProjectCoverTheme,
} from "@/data/projects";

type CoverVisual = {
  gradient: string;
  orbPrimary: string;
  orbSecondary: string;
  badgeBorder: string;
};

const coverVisuals: Record<ProjectCoverTheme, CoverVisual> = {
  condolencias: {
    gradient: "from-indigo-950 via-indigo-800 to-violet-700",
    orbPrimary: "bg-indigo-400/25",
    orbSecondary: "bg-violet-300/20",
    badgeBorder: "border-indigo-300/30",
  },
  edictos: {
    gradient: "from-slate-900 via-blue-800 to-cyan-700",
    orbPrimary: "bg-sky-400/25",
    orbSecondary: "bg-cyan-300/20",
    badgeBorder: "border-sky-300/30",
  },
  ads: {
    gradient: "from-purple-950 via-fuchsia-800 to-rose-700",
    orbPrimary: "bg-fuchsia-400/25",
    orbSecondary: "bg-rose-300/20",
    badgeBorder: "border-fuchsia-300/30",
  },
  intevo: {
    gradient: "from-emerald-950 via-teal-800 to-emerald-600",
    orbPrimary: "bg-emerald-400/25",
    orbSecondary: "bg-teal-300/20",
    badgeBorder: "border-emerald-300/30",
  },
  "kinpos-legacy": {
    gradient: "from-amber-950 via-orange-800 to-rose-800",
    orbPrimary: "bg-amber-400/25",
    orbSecondary: "bg-orange-300/20",
    badgeBorder: "border-amber-300/30",
  },
  "kinpos-modular": {
    gradient: "from-cyan-950 via-primary to-secondary",
    orbPrimary: "bg-accent/30",
    orbSecondary: "bg-secondary/30",
    badgeBorder: "border-cyan-300/30",
  },
};

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<CompanyFilter>("Todos");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const filterCounts = useMemo<Record<CompanyFilter, number>>(() => {
    const counts: Record<CompanyFilter, number> = {
      Todos: projects.length,
      "El Tiempo": 0,
      Intevo: 0,
      KinPOS: 0,
    };

    for (const project of projects) {
      counts[project.companyGroup] += 1;
    }

    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "Todos") {
      return projects;
    }
    return projects.filter((project) => project.companyGroup === activeFilter);
  }, [activeFilter]);

  const openModal = useCallback((project: Project) => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setSelectedProject(project);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  useEffect(() => {
    if (!selectedProject) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusableElements =
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );

        if (focusableElements.length === 0) {
          event.preventDefault();
          dialogRef.current.focus();
          return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [selectedProject, closeModal]);

  const activeCover = selectedProject
    ? coverVisuals[selectedProject.coverTheme]
    : null;

  return (
    <section id="proyectos" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">
            Lo que he construido
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Mis <span className="gradient-text">proyectos</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base">
            Proyectos corporativos en los que he participado. Selecciona una
            tarjeta para conocer el detalle, mis aportes y el stack utilizado.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filtrar proyectos por empresa"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
        >
          {companyFilters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark ${
                  isActive
                    ? "bg-primary text-white border-primary shadow-lg shadow-primary/25"
                    : "bg-dark-card/60 text-slate-300 border-slate-700/60 hover:border-primary/50 hover:text-white"
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`text-xs font-mono px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {filterCounts[filter]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const cover = coverVisuals[project.coverTheme];
            return (
              <article
                key={project.id}
                className="glass-card relative overflow-hidden flex flex-col group hover:border-primary/50 focus-within:border-primary/70 focus-within:ring-2 focus-within:ring-accent transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  aria-hidden="true"
                  className={`relative h-36 bg-gradient-to-br ${cover.gradient} p-5 flex flex-col justify-between overflow-hidden`}
                >
                  <div
                    className={`absolute -top-10 -right-10 w-36 h-36 rounded-full blur-2xl ${cover.orbPrimary}`}
                  />
                  <div
                    className={`absolute -bottom-12 -left-8 w-32 h-32 rounded-full blur-2xl ${cover.orbSecondary}`}
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_60%)]" />

                  <div className="relative flex items-start justify-between gap-3">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-950/40 backdrop-blur-sm border border-white/15 text-[11px] font-mono text-slate-100">
                      {project.company}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-950/35 backdrop-blur-sm border border-white/10 text-[11px] font-mono text-slate-200 whitespace-nowrap">
                      {project.period}
                    </span>
                  </div>

                  <div className="relative flex items-end justify-between">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-slate-950/35 backdrop-blur-md border ${cover.badgeBorder} flex items-center justify-center text-2xl shadow-lg group-hover:scale-105 transition-transform duration-300`}
                    >
                      <span>{project.emoji}</span>
                    </div>
                    <span className="text-xs font-mono text-white/80 tracking-wide">
                      Proyecto privado
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1 gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-primary transition-colors">
                      <button
                        type="button"
                        onClick={() => openModal(project)}
                        aria-label={`Ver detalle del proyecto ${project.name} en ${project.company} (${project.period})`}
                        className="text-left focus:outline-none after:absolute after:inset-0 after:content-['']"
                      >
                        {project.name}
                      </button>
                    </h3>
                    <p className="text-xs font-mono text-accent mt-1">
                      {project.company} · {project.period}
                    </p>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed flex-1">
                    {project.shortSummary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-primary/10 border border-primary/20 text-primary text-xs rounded-lg font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    aria-hidden="true"
                    className="pt-3 mt-1 border-t border-slate-700/50 flex items-center justify-between text-xs font-medium text-slate-300 group-hover:text-accent transition-colors"
                  >
                    <span>Ver detalle y aportes</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedProject && activeCover && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fade-in"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-description"
            tabIndex={-1}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-2xl bg-dark-card border border-slate-700/70 shadow-2xl shadow-slate-950/80 flex flex-col focus:outline-none"
          >
            <div
              className={`relative bg-gradient-to-br ${activeCover.gradient} p-6 sm:p-7 overflow-hidden shrink-0`}
            >
              <div
                aria-hidden="true"
                className={`absolute -top-12 -right-12 w-44 h-44 rounded-full blur-2xl ${activeCover.orbPrimary}`}
              />
              <div
                aria-hidden="true"
                className={`absolute -bottom-14 -left-10 w-40 h-40 rounded-full blur-2xl ${activeCover.orbSecondary}`}
              />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className={`w-14 h-14 rounded-2xl bg-slate-950/40 backdrop-blur-md border ${activeCover.badgeBorder} flex items-center justify-center text-3xl shadow-lg shrink-0`}
                  >
                    <span>{selectedProject.emoji}</span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-950/40 border border-white/15 text-xs font-mono text-slate-100">
                        {selectedProject.company}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-950/35 border border-white/10 text-xs font-mono text-slate-200">
                        {selectedProject.period}
                      </span>
                    </div>
                    <h3
                      id="project-modal-title"
                      className="text-2xl sm:text-3xl font-bold text-white"
                    >
                      {selectedProject.name}
                    </h3>
                  </div>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Cerrar detalle del proyecto"
                  className="p-2 rounded-xl bg-slate-950/40 hover:bg-slate-950/65 border border-white/15 text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
                    aria-hidden="true"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-7 overflow-y-auto space-y-6">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-accent mb-2">
                  Descripción
                </h4>
                <p
                  id="project-modal-description"
                  className="text-slate-300 text-sm sm:text-base leading-relaxed"
                >
                  {selectedProject.description}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-accent mb-3">
                  Aportes principales
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-slate-300 text-sm sm:text-base leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-accent mb-3">
                  Stack tecnológico
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-primary/15 border border-primary/25 text-primary text-xs sm:text-sm rounded-lg font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 sm:px-7 py-4 border-t border-slate-700/60 bg-dark/50 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <p className="text-xs text-slate-400">
                Proyecto corporativo privado · Sin enlaces públicos por
                confidencialidad.
              </p>
              <button
                type="button"
                onClick={closeModal}
                className="px-4 py-2 rounded-xl bg-primary/15 hover:bg-primary/25 border border-primary/30 text-sm font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
