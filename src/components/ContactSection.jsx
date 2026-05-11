import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaCopy, FaEnvelope, FaLinkedin, FaGithub, FaInstagram, FaDiscord } from 'react-icons/fa';

function ContactSection({ contact }) {
  const [toast, setToast] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const detectMobile = () => {
      const userAgent = navigator.userAgent || '';
      const hasTouchLayout = window.matchMedia('(pointer: coarse)').matches && window.innerWidth < 768;
      return /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent) || hasTouchLayout;
    };

    setIsMobile(detectMobile());
  }, []);

  const handleCopyEmail = async (email) => {
    await navigator.clipboard.writeText(email);
    setToast(true);
    window.setTimeout(() => setToast(false), 2200);
  };

  const getEmailHref = (email) => {
    const encodedEmail = encodeURIComponent(email);
    return isMobile
      ? `mailto:${email}`
      : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedEmail}`;
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mb-12">
        <p className="text-sm uppercase tracking-[0.4em] text-cyan-300/80">Contact</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">Need a Website or App?</h2>
      </div>

      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/80">Email</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {[contact.email, contact.secondaryEmail].filter(Boolean).map((email) => (
                <div
                  key={email}
                  className="contact-card group relative z-0 inline-flex overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100"
                >
                  <a
                    href={getEmailHref(email)}
                    target={isMobile ? undefined : '_blank'}
                    rel={isMobile ? undefined : 'noreferrer'}
                    className="inline-flex items-center gap-2"
                    aria-label={`Compose email to ${email}`}
                  >
                    <FaEnvelope size={16} />
                    <span>{email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyEmail(email)}
                    className="ml-1 inline-flex text-slate-500 opacity-0 transition duration-200 hover:text-cyan-100 group-hover:opacity-70 focus:opacity-100"
                    aria-label={`Copy ${email}`}
                    title={`Copy ${email}`}
                  >
                    <FaCopy size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/80">Social</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href="https://github.com/oreo009" target="_blank" rel="noreferrer" className="contact-card relative z-0 inline-flex overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100">
                <FaGithub /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/aryav-pandey-a30742268" target="_blank" rel="noreferrer" className="contact-card relative z-0 inline-flex overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100">
                <FaLinkedin /> LinkedIn
              </a>
              <a href="https://www.instagram.com/aryav_pandey_/?hl=en" target="_blank" rel="noreferrer" className="contact-card relative z-0 inline-flex overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100">
                <FaInstagram /> Instagram
              </a>
              <a href="https://discord.com/users/724233902222344243" target="_blank" rel="noreferrer" className="contact-card relative z-0 inline-flex overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100">
                <FaDiscord /> Discord
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-3xl border border-cyan-300/20 bg-slate-950/95 px-6 py-4 text-sm text-slate-100 shadow-soft"
          >
            Email copied to clipboard.
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default ContactSection;
