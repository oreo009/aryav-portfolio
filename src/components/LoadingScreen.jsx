import { motion } from 'framer-motion';

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-slate-900/95 px-8 py-10 shadow-soft"
      >
        <div className="h-14 w-14 rounded-3xl bg-slate-800/80 ring-1 ring-white/10" />
        <div className="space-y-2 text-center">
          <p className="text-sm uppercase tracking-[0.18em] text-slate-400/90">Getting things ready...</p>
          <p className="max-w-xs text-sm text-slate-300/90">Trying not to break production.</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default LoadingScreen;
