import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiBars3, HiXMark } from 'react-icons/hi2';

function Navbar({ activeSection, mobileOpen, setMobileOpen, links, onEasterEgg }) {
  const [logoClicks, setLogoClicks] = useState(0);

  const handleLogoClick = () => {
    setLogoClicks((current) => {
      const next = current + 1;
      if (next >= 5) {
        onEasterEgg?.();
        return 0;
      }
      return next;
    });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-surface/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.08em] text-slate-100 transition duration-300 hover:text-cyan-200"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-100/15 bg-slate-900/65 text-xs font-semibold text-cyan-100/85">AP</span>
          <span>aryav.dev</span>
        </a>

        <div className="hidden items-center gap-12 md:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`text-sm transition duration-200 ${
                activeSection === link.id ? 'text-cyan-200/80 font-medium' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          onClick={() => setMobileOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/80 text-slate-200 transition hover:border-cyan-400/30 hover:text-cyan-200 md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <HiXMark size={22} /> : <HiBars3 size={22} />}
        </button>
      </nav>

      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={mobileOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden border-t border-white/10 bg-surface/95 md:hidden"
      >
        <div className="space-y-2 px-5 py-4">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMobileOpen(false)}
              className={`block rounded-2xl px-4 py-3 text-sm font-medium transition ${
                activeSection === link.id ? 'bg-slate-800 text-cyan-200/80' : 'text-slate-300 hover:bg-slate-900/70 hover:text-slate-100'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </motion.div>

    </header>
  );
}

export default Navbar;
