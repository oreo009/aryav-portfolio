import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import ScrollIndicator from './components/ScrollIndicator.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import HeroSection from './components/HeroSection.jsx';
import SkillsSection from './components/SkillsSection.jsx';
import WorkSection from './components/WorkSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import content from './data/content.js';

const sectionIds = content.navigation.map((item) => item.id);

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showLoader, setShowLoader] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [cyberCrash, setCyberCrash] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowLoader(false), 800);
    return () => window.clearTimeout(timer);
  }, []);

  const triggerCyberCrash = useCallback(() => {
    setCyberCrash(true);
    window.setTimeout(() => setCyberCrash(false), 3600);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scroll = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scroll / docHeight) * 100)) : 0);

      const marker = 160;
      const isNearBottom = docHeight > 0 && scroll >= docHeight - 8;
      const active = isNearBottom
        ? sectionIds[sectionIds.length - 1]
        : sectionIds.reduce((currentActive, id) => {
        const el = document.getElementById(id);
        if (!el) return currentActive;
        const bounds = el.getBoundingClientRect();
        return bounds.top <= marker ? id : currentActive;
      }, sectionIds[0]);
      if (active) {
        setActiveSection(active);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navProps = useMemo(
    () => ({
      activeSection,
      mobileOpen,
      setMobileOpen,
      onEasterEgg: triggerCyberCrash,
      sectionIds,
      links: content.navigation,
    }),
    [activeSection, mobileOpen, triggerCyberCrash]
  );

  return (
    <div className={`texture-bg relative bg-surface text-slate-100 ${cyberCrash ? 'cyber-crash' : ''}`}>
      <ScrollIndicator value={progress} />
      <Navbar {...navProps} />
      <main className="relative mx-auto max-w-6xl px-5 pb-20 pt-20 sm:px-6 lg:px-8">
        <HeroSection />
        <SkillsSection skills={content.skills} />
        <WorkSection projects={content.projects} />
        <ContactSection contact={content.contact} />
      </main>
      <Footer />
      {cyberCrash && (
        <div className="cyber-crash-overlay" aria-hidden="true">
          <div className="cyber-crash-label">
            <span>signal interrupted</span>
          </div>
        </div>
      )}
      <AnimatePresence>{showLoader && <LoadingScreen />}</AnimatePresence>
    </div>
  );
}

export default App;
