import { motion } from 'framer-motion';

function SkillsSection({ skills }) {
  return (
    <section id="skills" className="pb-16 pt-12 sm:pb-20 sm:pt-16">
      <div className="mb-12">
        <p className="text-sm font-medium uppercase tracking-[0.4em] text-cyan-300/70">Skills</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">Tools & Technologies</h2>
      </div>

      <div className="skills-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((category, categoryIndex) => (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            className="skill-card group relative z-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-slate-950/35 p-5"
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="text-lg font-semibold tracking-tight text-slate-100">{category.category}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/[0.07] bg-slate-900/55 px-3 py-1.5 text-sm leading-5 text-slate-400"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
