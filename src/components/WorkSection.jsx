import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';

function WorkSection({ projects }) {
  return (
    <section id="work" className="py-16 sm:py-20">
      <div className="mb-12">
        <p className="text-sm uppercase tracking-[0.4em] text-cyan-300/80">Work</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">Things I've Built</h2>
      </div>

      <div className="space-y-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="border-b border-slate-800 pb-8"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-medium text-slate-100">{project.title}</h3>
                <p className="mt-1 text-slate-400">{project.description}</p>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                <FaGithub size={16} />
                View on GitHub
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default WorkSection;
