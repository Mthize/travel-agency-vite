import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import ReservationForm from './ReservationForm';
import { cn } from '../lib/utils';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Dates', path: '/dates' },
  { name: 'Travel', path: '/travel' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
  { name: 'Support', path: '/support' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [showReserve, setShowReserve] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'glass-panel fixed left-1/2 top-4 z-50 flex -translate-x-1/2 items-center justify-between rounded-full border border-white/10 backdrop-blur-md transition-all duration-500 ease-out',
          scrolled ? 'w-[80%] max-w-5xl bg-black/60 px-6 py-3' : 'w-[95%] max-w-7xl bg-black/20 px-8 py-4',
        )}
      >
        <div className="flex items-center gap-12">
          <Link to="/" className="group flex items-center gap-2 font-serif text-xl font-bold tracking-widest text-white">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white font-serif text-lg italic text-black transition-colors group-hover:bg-brand-gold">
              P
            </div>
            <span>PalmView</span>
          </Link>

          <nav className="hidden gap-8 font-sans text-sm text-white/80 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  'group relative text-xs uppercase tracking-wide transition-colors hover:text-white',
                  location.pathname === item.path && 'font-semibold text-white',
                )}
              >
                {item.name}
                {location.pathname === item.path && <span className="absolute -bottom-1 left-0 h-px w-full bg-white" />}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/contact" className="hidden text-sm font-semibold text-white transition-colors hover:text-brand-gold md:block">
            Login
          </Link>
          <button
            onClick={() => setShowReserve(true)}
            className="rounded-full bg-white px-6 py-2 font-sans text-sm font-semibold text-black transition-transform hover:scale-105 hover:bg-brand-gold hover:text-white"
            type="button"
          >
            Reserve
          </button>
        </div>
      </header>

      <AnimatePresence>
        {showReserve && <ReservationForm onClose={() => setShowReserve(false)} />}
      </AnimatePresence>
    </>
  );
}
