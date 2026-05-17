'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative bg-white py-32 px-6 border-t border-black/5 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/4 h-1/4 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-16 relative z-10">
        <div className="flex flex-col gap-12">
          <motion.h2
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 1 }}
             className="text-6xl sm:text-8xl lg:text-9xl font-display font-black leading-[0.7] uppercase tracking-tighter"
          >
            SAY <br />
            <span className="text-primary italic">HI.</span>
          </motion.h2>
          <div className="font-mono text-[10px] text-black/20 uppercase tracking-[0.5em] flex flex-col gap-4 font-bold">
             <span>© 2024 PORTFOLIO • ARCHITECT EDITION</span>
             <span>BUILDING THE FUTURE OF THE WEB</span>
          </div>
        </div>

        <div className="flex flex-col gap-12 items-end text-right">
          <div className="flex items-center gap-8 font-mono text-[10px] text-black/50 uppercase tracking-[0.4em] font-bold">
             <a href="#" className="hover:text-primary transition-colors">WORK</a>
             <a href="#" className="hover:text-primary transition-colors">ABOUT</a>
             <a href="#" className="hover:text-primary transition-colors">STACK</a>
          </div>
          <div className="text-xs font-mono text-black/30 flex items-center gap-3 font-bold">
             <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(255,77,77,0.5)]" />
             AVAILABLE // NEXT CYCLE {new Date().getFullYear() + 1}
          </div>
          <motion.a
            href="#"
            whileHover={{ scale: 1.15, rotate: -2 }}
            className="text-8xl sm:text-9xl font-display font-black leading-none text-outline group transition-all"
          >
            <span className="group-hover:text-primary group-hover:text-outline-active transition-all tracking-tighter">DEV.</span>
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
