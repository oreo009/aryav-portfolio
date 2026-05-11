import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

function ProjectsSection({ projects }) {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="relative py-16 sm:py-20">
      <div className="mb-12 max-w-3xl">
        <p className="text-sm uppercase tracking-[0.4em] text-cyan-300/80">Projects</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">Deployment-grade showcase cards.</h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
          Each project is presented like a live service in a control center: status, stack, and action cards with premium motion.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {projects.map((project) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-soft transition hover:-translate-y-1 hover:border-cyan-400/20"
          >
            <div className="absolute inset-x-0 top-0 h-20 bg-[radial-gradient(circle_at_top,rgba(79,203,255,0.18),transparent_55%)] opacity-70" />
            <div className="relative space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/80">{project.role}</p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-100">{project.name}</h3>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold text-slate-950 ${project.statusColor}`}>{project.status}</span>
              </div>
              <p className="text-sm leading-6 text-slate-300">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-2xl bg-slate-900/80 px-3 py-1 text-xs text-slate-300">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-2 rounded-3xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  View details
                </button>
                <a href={project.demo} className="inline-flex items-center gap-2 rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-2 text-sm text-slate-100 transition hover:border-cyan-400/20 hover:text-cyan-200">
                  Live demo
                  <FaExternalLinkAlt size={12} />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/90 px-4 py-6 sm:items-center sm:px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="w-full max-w-3xl rounded-[36px] border border-white/10 bg-slate-950/95 p-6 shadow-soft backdrop-blur-xl"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-slate-100">{activeProject.name}</h3>
                  <p className="mt-2 text-sm text-slate-400">{activeProject.role}</p>
                </div>
                <button
                  onClick={() => setActiveProject(null)}
                  className="inline-flex items-center justify-center rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/20 hover:text-cyan-100"
                >
                  Close
                </button>
              </div>
              <div className="mt-6 grid gap-6 md:grid-cols-[1fr_0.9fr]">
                <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/80 p-6">
                  <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/80">Infrastructure summary</p>
                  <p className="text-slate-300 leading-7">{activeProject.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {activeProject.tags.map((tag) => (
                      <span key={tag} className="rounded-2xl bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
                  <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/80">Deployment actions</p>
                  <div className="mt-5 space-y-4">
                    <a href={activeProject.github} className="flex items-center justify-between rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/20 hover:text-cyan-100">
                      <span>View repository</span>
                      <FaGithub size={16} />
                    </a>
                    <a href={activeProject.demo} className="flex items-center justify-between rounded-3xl border border-white/10 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-200 transition hover:bg-cyan-400/15 hover:text-cyan-100">
                      <span>Open live preview</span>
                      <FaExternalLinkAlt size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default ProjectsSection;
