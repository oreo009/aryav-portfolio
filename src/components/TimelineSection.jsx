import { motion } from 'framer-motion';

function TimelineSection({ timeline }) {
  return (
    <section id="timeline" className="relative py-16 sm:py-20">
      <div className="mb-12 max-w-3xl">
        <p className="text-sm uppercase tracking-[0.4em] text-cyan-300/80">Experience</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">A modern timeline for real engineering progress.</h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
          Milestones, certifications, and hackathon achievements shown with polished motion and glowing timeline markers.
        </p>
      </div>

      <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-slate-950/80 p-6 shadow-glow backdrop-blur-xl sm:p-8">
        <div className="absolute inset-y-0 left-10 hidden w-px bg-gradient-to-b from-cyan-400/60 via-transparent to-cyan-400/60 md:block" />
        <div className="grid gap-8 md:pl-16">
          {timeline.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-120px' }}
              transition={{ duration: 0.55, ease: 'easeOut', delay: index * 0.08 }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-soft"
            >
              <div className="absolute -left-11 top-6 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/90 border border-cyan-400/20 text-xs text-cyan-200 shadow-soft">
                {item.year}
              </div>
              <div className="ml-2 space-y-3 md:ml-3">
                <p className="text-lg font-semibold text-slate-100">{item.title}</p>
                <p className="text-sm leading-7 text-slate-300">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TimelineSection;
