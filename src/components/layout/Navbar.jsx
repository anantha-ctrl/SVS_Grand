import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX, FiArrowRight } from 'react-icons/fi';
import { brand, navLinks, contact } from '../../data/site';
import { useSmoothScroll } from '../../lib/smoothScroll';
import { useEnquiry } from '../../lib/enquiry';
import ThemeToggle from '../ui/ThemeToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const lenis = useSmoothScroll();
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close on route change
  useEffect(() => setOpen(false), [location.pathname]);

  // Body scroll lock via Lenis + overflow
  useEffect(() => {
    if (open) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open, lenis]);

  return (
    <>
      <motion.header
        data-theme="dark"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-6"
      >
        <nav
          className={`flex w-full max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ease-luxe sm:px-7 ${
            scrolled
              ? 'glass-strong shadow-luxe'
              : 'border border-transparent bg-transparent'
          }`}
          aria-label="Primary"
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3" aria-label={`${brand.name} home`}>
            <img src={brand.logo} alt="" className="h-10 w-10 sm:h-11 sm:w-11" />
            <span className="font-serif text-lg tracking-wide2 text-white sm:text-xl">
              SVS <span className="text-gold">GRAND</span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `group relative block px-4 py-2 font-sans text-xs uppercase tracking-wide2 transition-colors ${
                      isActive ? 'text-gold' : 'text-mist/80 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      <span
                        className={`absolute inset-x-4 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-500 ease-luxe ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openEnquiry}
              className="group hidden items-center gap-2 text-xs uppercase tracking-wide2 text-white lg:inline-flex"
            >
              <span className="relative">
                Enquire
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-luxe group-hover:scale-x-100" />
              </span>
              <FiArrowRight className="text-gold transition-transform duration-500 ease-luxe group-hover:translate-x-1" />
            </button>

            <ThemeToggle className="hidden lg:flex" />

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:text-gold lg:hidden"
            >
              <FiMenu className="text-xl" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile fullscreen overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            data-theme="dark"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between px-6 pt-6">
              <Link to="/" className="flex items-center gap-3">
                <img src={brand.logo} alt="" className="h-10 w-10" />
                <span className="font-serif text-lg tracking-wide2 text-white">
                  SVS <span className="text-gold">GRAND</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:text-gold"
              >
                <FiX className="text-xl" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col items-center justify-center gap-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `block py-2 font-serif text-4xl tracking-wide transition-colors sm:text-5xl ${
                        isActive ? 'text-gold' : 'text-white hover:text-gold'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col items-center gap-5 px-6 pb-10"
            >
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openEnquiry();
                }}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-xs uppercase tracking-wide2 text-ink"
              >
                Enquire Now <FiArrowRight />
              </button>
              <a href={contact.phoneHref} className="text-sm text-mist/70 hover:text-gold">
                {contact.phoneDisplay}
              </a>
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-wide2 text-mist/50">
                Theme <ThemeToggle />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
