import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const statusMessages = [
  'Still learning, still building',
  'Exploring cloud and DevOps',
  'Building projects with care',
  'Learning by making things',
];

function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % statusMessages.length);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [index]);

  return (
    <section id="home" className="relative pb-16 pt-8 sm:pb-20 sm:pt-10 lg:pb-24">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-10">
        <div className="space-y-7">
          <div className="space-y-4">
            <p className="text-lg font-semibold uppercase tracking-[0.34em] text-cyan-200/70">Aryav Pandey</p>
            <h1 className="max-w-3xl text-[2.3rem] font-semibold leading-tight tracking-tight text-slate-100 sm:text-5xl lg:text-[3.05rem]">
              <span className="sm:whitespace-nowrap">B.Tech CSE Student</span>
              <span className="hidden px-3 text-slate-500 sm:inline">&bull;</span>
              <span className="block whitespace-nowrap sm:inline">Cloud & DevOps</span>
            </h1>
            <p className="max-w-[520px] text-base leading-7 text-slate-300">
              I'm a Computer Science student specializing in Cloud Computing, exploring development, cloud, and DevOps through projects and hands-on learning.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="/resume.pdf" className="inline-flex min-h-12 w-full items-center justify-center rounded-3xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_10px_22px_rgba(34,211,238,0.08)] transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-300 hover:shadow-[0_12px_26px_rgba(34,211,238,0.10)] sm:w-auto">
              Resume
            </a>
            <a href="https://github.com/oreo009" target="_blank" rel="noreferrer" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-3xl border border-slate-500/70 bg-slate-900/45 px-6 py-3 text-sm text-slate-100 shadow-[0_12px_30px_rgba(0,0,0,0.12)] transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-slate-800/70 hover:text-cyan-100 sm:w-auto">
              <FaGithub size={16} />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/aryav-pandey-a30742268" target="_blank" rel="noreferrer" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-3xl border border-slate-500/70 bg-slate-900/45 px-6 py-3 text-sm text-slate-100 shadow-[0_12px_30px_rgba(0,0,0,0.12)] transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-slate-800/70 hover:text-cyan-100 sm:w-auto">
              <FaLinkedin size={16} />
              LinkedIn
            </a>
          </div>

          <div className="status-card relative z-0 max-w-[560px] overflow-hidden rounded-2xl border border-white/10 bg-slate-950/35 px-4 py-3 text-slate-100">
            <p className="text-[0.7rem] uppercase tracking-[0.32em] text-cyan-300/60">Status</p>
            <p className="relative mt-1.5 flex h-6 items-center overflow-hidden text-sm font-medium text-slate-200">
              <AnimatePresence mode="wait">
                <motion.span
                  key={statusMessages[index]}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                >
                  {statusMessages[index]}
                </motion.span>
              </AnimatePresence>
            </p>
          </div>
        </div>

        <div className="relative mx-auto flex h-44 w-full max-w-56 items-center justify-center sm:h-52 lg:h-64 lg:max-w-none">
          <div className="profile-image relative h-40 w-40 overflow-hidden rounded-full border border-cyan-100/10 bg-slate-900/45 sm:h-44 sm:w-44 lg:h-48 lg:w-48">
            <img
              src="/profile.webp"
              alt="Aryav Pandey"
              className="h-full w-full object-cover contrast-105 brightness-95 saturate-75 opacity-90"
            />
            <div className="absolute inset-0 rounded-full bg-cyan-950/10" />
          </div>

        </div>
      </div>
    </section>
  );
}

export default HeroSection;
