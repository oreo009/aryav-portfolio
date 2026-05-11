import { FaCat } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="group relative border-t border-white/10 bg-surface/95 px-5 py-10 text-center text-sm text-slate-400/90 backdrop-blur-xl sm:px-6">
      <p className="max-w-xs mx-auto leading-7">Still learning. Still building.</p>
      <p className="mt-3 opacity-90">© 2026 Aryav Pandey</p>
      <span className="footer-cat absolute inset-x-0 bottom-4 pointer-events-auto">
        <span className="footer-cat-inner absolute left-1/2 -translate-x-1/2">
          <FaCat size={30} />
        </span>
      </span>
    </footer>
  );
}

export default Footer;
