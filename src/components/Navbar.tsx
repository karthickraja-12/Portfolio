'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const links = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Connect', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed top-6 md:top-8 left-1/2 -translate-x-1/2 z-50 py-3 px-5 md:px-6 transition-all duration-500 rounded-full border border-black/5 w-[90%] max-w-lg md:w-auto ${
          scrolled ? 'bg-black text-white shadow-xl scale-95' : 'bg-white/80 backdrop-blur-md text-black'
        }`}
      >
        <div className="flex items-center justify-between md:justify-start gap-8">
          {/* Logo */}
          <a href="#" className="font-display font-black text-lg group overflow-hidden h-6">
            <motion.div
              animate={{ y: [0, -24, 0] }}
              transition={{ duration: 0.5, delay: 2, repeat: Infinity, repeatDelay: 10 }}
            >
              <span className="block h-6 uppercase tracking-tighter">Dev.</span>
              <span className="block h-6 text-primary uppercase tracking-tighter">Art.</span>
            </motion.div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`font-mono text-[10px] uppercase tracking-widest transition-all duration-300 relative group ${
                  scrolled ? 'text-white/50 hover:text-primary' : 'text-black/50 hover:text-primary'
                }`}
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Action and Hamburger controls */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:karthickrajabm@gmail.com"
              className={`px-4 py-1.5 rounded-full text-[10px] uppercase font-bold transition-all ${
                scrolled ? 'bg-primary text-black hover:bg-white' : 'bg-black text-white hover:bg-primary'
              }`}
            >
              Hire
            </a>

            {/* Mobile Burger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex md:hidden flex-col gap-1.5 justify-center items-center w-6 h-6 border-0 bg-transparent cursor-pointer focus:outline-none"
              aria-label="Toggle Menu"
            >
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Glassmorphic Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-lg flex flex-col justify-center items-center md:hidden"
          >
            <div className="flex flex-col gap-8 text-center">
              {links.map((link, idx) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="font-display font-black text-4xl uppercase tracking-tighter text-white hover:text-primary transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
