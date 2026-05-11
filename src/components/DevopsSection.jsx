import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiSparkles, HiServerStack } from 'react-icons/hi2';

function DevopsSection({ logs, terminalMode }) {
  const services = useMemo(
    () => [
      { label: 'API Gateway', value: 'Running', color: 'bg-emerald-500' },
      { label: 'Build Agent', value: 'Stable', color: 'bg-sky-500' },
      { label: 'Metrics', value: 'Streaming', color: 'bg-cyan-400' },
      { label: 'Cluster', value: 'Healthy', color: 'bg-emerald-500' },
    ],
    []
  );

  return (
    <section id="devops" className="relative py-16 sm:py-20">
      <div className="mb-12 max-w-3xl">
        <p className="text-sm uppercase tracking-[0.4em] text-cyan-300/80">DevOps console</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">Interactive pipeline and infrastructure status.</h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
          A premium section inspired by deployment dashboards, including terminal logs, health statuses, and subtle infrastructure motion.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-soft backdrop-blur-xl"
        >
          <div className="flex items-center gap-3 text-cyan-300">
            <HiServerStack size={24} />
            <span className="font-medium uppercase tracking-[0.28em] text-cyan-200/90">Pipeline monitor</span>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <div key={service.label} className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 transition hover:border-cyan-400/20">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">{service.label}</p>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <p className="text-2xl font-semibold text-slate-100">{service.value}</p>
                  <span className={`${service.color} rounded-full px-3 py-1 text-xs font-semibold text-slate-950`}>
                    {service.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-[28px] border border-white/10 bg-slate-900/75 p-5 text-sm text-slate-300 shadow-soft">
            <p className="mb-3 text-xs uppercase tracking-[0.28em] text-cyan-300/80">Live CI/CD feed</p>
            <div className="grid gap-3">
              <div className="rounded-3xl bg-slate-950/80 p-4 text-slate-200 shadow-inner">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Build pipeline</span>
                  <span>01:24:16</span>
                </div>
                <div className="mt-4 flex gap-3 text-[0.75rem] text-slate-300">
                  <span className="rounded-full bg-emerald-500/15 px-2 py-1">Success</span>
                  <span className="rounded-full bg-slate-800/80 px-2 py-1">Canary</span>
                </div>
              </div>
              <div className="overflow-hidden rounded-3xl bg-slate-950/90 p-4 text-xs leading-6 text-slate-300">
                <p className="text-slate-400">[INFO] Initializing Infrastructure...</p>
                <p className="mt-2 text-emerald-300">[SUCCESS] Deployment Completed</p>
                <p className="mt-2 text-slate-400">[INFO] Monitoring Active</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-soft backdrop-blur-xl"
        >
          <div className="flex items-center gap-3 text-cyan-300">
            <HiSparkles size={24} />
            <span className="font-medium uppercase tracking-[0.28em] text-cyan-200/90">Terminal simulation</span>
          </div>
          <div className="mt-6 space-y-4 rounded-[28px] border border-white/10 bg-slate-900/80 p-5 font-mono text-sm text-cyan-100 shadow-glow">
            {logs.map((entry) => (
              <div key={entry.label + entry.message} className="flex items-start gap-3">
                <span className={`mt-0.5 inline-flex h-3 w-3 rounded-full ${entry.type === 'success' ? 'bg-emerald-400' : entry.type === 'warn' ? 'bg-amber-400' : 'bg-cyan-400'}`} />
                <div>
                  <p className="text-[0.85rem] text-slate-100">
                    <span className="font-semibold text-cyan-200">{entry.label}</span> {entry.message}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <AnimatePresence>{terminalMode && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.3 }}
              className="mt-6 rounded-[28px] border border-cyan-400/20 bg-cyan-400/5 p-5"
            >
              <p className="text-sm text-cyan-200">Terminal mode active — hidden control panel enabled.</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-950/90 p-4 text-slate-300">
                  <p className="text-xs uppercase tracking-[0.34em] text-slate-400">Secret command</p>
                  <p className="mt-3 text-sm text-cyan-100">deploy --env=production --monitor=on</p>
                </div>
                <div className="rounded-3xl bg-slate-950/90 p-4 text-slate-300">
                  <p className="text-xs uppercase tracking-[0.34em] text-slate-400">Current session</p>
                  <p className="mt-3 text-sm text-cyan-100">Cloud console: secure</p>
                </div>
              </div>
            </motion.div>
          )}</AnimatePresence>

          <p className="mt-5 text-sm text-slate-400">
            Tip: press <span className="rounded-full bg-slate-900/85 px-2 py-1 text-cyan-200">Ctrl + `</span> to unlock optional terminal mode.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default DevopsSection;
