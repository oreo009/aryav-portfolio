import { motion } from 'framer-motion';
import { HiArrowUp } from 'react-icons/hi';

function ScrollToTop({ show }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 24 }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.25 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-3xl border border-white/10 bg-slate-900/90 text-cyan-200 shadow-soft backdrop-blur-xl transition hover:bg-slate-800"
      aria-label="Back to top"
    >
      <HiArrowUp size={20} />
    </motion.button>
  );
}

export default ScrollToTop;
