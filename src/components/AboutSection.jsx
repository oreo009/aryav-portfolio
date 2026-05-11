import { motion } from 'framer-motion';
import { HiSparkles } from 'react-icons/hi';

function AboutSection({ metrics }) {
  return (
    <section id="about" className="relative py-16 sm:py-20">
      <div className="mb-12 max-w-3xl">
        <p className="text-sm uppercase tracking-[0.4em] text-cyan-300/80">About me</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">A calm, dependable engineering mindset.</h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
          I build modern portfolios with the precision of a deployment pipeline and the polish of a dashboard interface. My work blends cloud native architecture, automation, and elegant product thinking.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="space-y-6 rounded-[32px] border border-white/10 bg-slate-950/80 p-8 shadow-glow backdrop-blur-xl"
        >
          <div className="flex items-center gap-3 text-cyan-300">
            <HiSparkles size={24} />
            <span className="font-medium uppercase tracking-[0.28em] text-cyan-200/90">Infrastructure at a glance</span>
          </div>
          <p className="text-slate-300 leading-7">
            My portfolio is more than a résumé. It is a compact control center with clean information hierarchy, meaningful interactions, and a strong infrastructure tone.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-3xl border border-white/10 bg-slate-900/85 p-5 shadow-soft">
                <p className="text-2xl font-semibold text-slate-100">{metric.value}</p>
                <p className="mt-2 text-sm text-slate-400">{metric.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="grid gap-4"
        >
          <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-8 shadow-soft backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.36em] text-cyan-300/80">Engineering Focus</p>
            <div className="mt-6 space-y-4 text-slate-300">
              <p>Fast builds with consistent deployment automation, observability-first dashboards, and infrastructure patterns built around reliability and developer trust.</p>
              <p>My toolkit is chosen to keep cloud workloads resilient while still delivering a premium product experience.</p>
            </div>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-8 shadow-soft backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.36em] text-cyan-300/80">Professional rhythm</p>
            <ol className="mt-6 space-y-4 text-slate-300">
              <li className="rounded-3xl bg-slate-900/75 p-4">Designed CI/CD pipelines that minimize failure blast radius.</li>
              <li className="rounded-3xl bg-slate-900/75 p-4">Built monitoring flows that turn metrics into fast decisions.</li>
              <li className="rounded-3xl bg-slate-900/75 p-4">Created polished dashboards that feel intuitive and controlled.</li>
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutSection;
