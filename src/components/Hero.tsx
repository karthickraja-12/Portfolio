'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import dynamic from 'next/dynamic';

const HeroCanvas = dynamic(() => import('./HeroCanvas'), { ssr: false });

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({ target: container, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollY, [0, 500], [0, 200]);
  const textScale = useTransform(scrollY, [0, 500], [1, 1.2]);

  return (
    <section ref={container} className="relative h-[110vh] w-full flex items-center justify-center overflow-hidden dot-grid bg-bg">
      <HeroCanvas />

      {/* Background Text Overlay (High Contrast) */}
      <motion.div
        style={{ y: textY, scale: textScale }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full z-0 pointer-events-none px-4"
      >
        <h1 className="text-[15vw] sm:text-[18vw] font-display font-black leading-[0.8] uppercase tracking-tighter text-black/5 whitespace-nowrap text-center">
          FULL STACK<br />DEVELOPER
        </h1>
      </motion.div>

      {/* Interaction Layer (White-on-Light Contrast Focus) */}
      <div className="relative z-10 text-center max-w-5xl px-4 flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-primary font-mono text-[10px] uppercase tracking-[0.5em] font-black mb-6 bg-primary/10 px-6 py-2 rounded-full border-2 border-primary/20"
        >
          Building Real-World SaaS & Scalable Web Apps
        </motion.p>
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-5xl sm:text-7xl lg:text-[10vw] font-display font-black leading-[0.8] mb-12 text-black tracking-tighter uppercase"
        >
          Creative Tech<br />
          <span className="text-primary italic">Architecture</span>
        </motion.h2>

        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.5 }}
           className="max-w-2xl text-xl font-bold text-black/60 mb-12 uppercase tracking-tighter"
        >
           Full-Stack Developer Focused on High-Performance Products & Immersive 3D Experiences.
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto px-4 justify-center"
        >
          <a
            href="#projects"
            className="group relative bg-black text-white px-10 py-5 font-display font-black text-xs uppercase tracking-widest rounded-full overflow-hidden transition-all duration-500 hover:bg-primary shadow-[20px_20px_40px_rgba(0,0,0,0.1)] active:scale-95 flex items-center justify-center gap-3 w-full sm:w-auto"
          >
            <span className="relative z-10">VIEW RECENT WORK</span>
            <span className="text-lg relative z-10">→</span>
          </a>
          <a
             href="#contact"
             className="px-10 py-5 border-4 border-black text-black font-display font-black text-xs uppercase tracking-widest rounded-full hover:border-primary hover:text-primary transition-all active:scale-95 text-center w-full sm:w-auto"
          >
            CONNECT // HIRE
          </a>
        </motion.div>
      </div>

      {/* Kinetic Marquee (Bottom) - High Visibility */}
      <div className="absolute bottom-10 left-0 w-full overflow-hidden pointer-events-none opacity-20">
        <div className="kinetic-marquee font-display text-[15vw] h-[15vw] font-black text-black translate-y-[-1/2] text-outline opacity-20">
          <span>CREATIVE DEVELOPER • REAL PROJECTS • FULL STACK • CREATIVE DEVELOPER • REAL PROJECTS • FULL STACK • </span>
          <span>CREATIVE DEVELOPER • REAL PROJECTS • FULL STACK • CREATIVE DEVELOPER • REAL PROJECTS • FULL STACK • </span>
        </div>
      </div>
    </section>
  );
}
