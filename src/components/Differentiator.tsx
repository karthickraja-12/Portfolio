'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const differentiators = [
  {
    icon: '🎯',
    title: 'REAL PRODUCTS',
    desc: 'EXPERIENCE BEYOND TUTORIALS. I ARCHITECT SYSTEMS THAT SOLVE ACTUAL BUSINESS PAIN POINTS THROUGH CODE.',
  },
  {
    icon: '⚡',
    title: 'FULL-STACK PRIDE',
    desc: 'FROM DATABASE SCHEMA TO PIXEL-PERFECT UI. COMPLETE OWNERSHIP OF THE PRODUCT LIFE CYCLE OPS.',
  },
  {
    icon: '🚀',
    title: 'SCALABLE DESIGN',
    desc: 'CLOUD-NATIVE INFRASTRUCTURE BY DEFAULT. SECURITY, MONITORING, AND SPEED ARE OUR BASELINE.',
  },
];

export default function Differentiator() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const xReverse = useTransform(scrollYProgress, [0, 1], [0, 500]);

  return (
    <section ref={container} className="section-pad relative overflow-hidden bg-white border-y-4 border-black py-48 md:py-96">
      {/* Kinetic Text Overlay (Light Mode - Enhanced Contrast) */}
      <div className="absolute top-0 left-0 w-full opacity-10 pointer-events-none">
        <motion.div
           style={{ x }}
           className="font-display font-black text-[30vw] whitespace-nowrap text-outline"
        >
          REAL PRODUCTS • REAL IMPACT • REAL PRODUCTS • REAL IMPACT • 
        </motion.div>
        <motion.div
           style={{ x: xReverse }}
           className="font-display font-black text-[30vw] whitespace-nowrap text-outline translate-y-[-10vw]"
        >
           REAL PRODUCTS • REAL IMPACT • REAL PRODUCTS • REAL IMPACT • 
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.h2
           initial={{ opacity: 0, scale: 0.8 }}
           whileInView={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1 }}
           className="text-7xl sm:text-9xl lg:text-[14vw] font-display font-black leading-[0.7] uppercase mb-32 tracking-tighter"
        >
           I BUILD <br />
           <span className="text-primary italic">PRODUCTS</span><br />
           NOT PROJECTS.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mt-48">
          {differentiators.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-bg p-16 text-left border-4 border-black relative group overflow-hidden rounded-[40px] shadow-[30px_30px_0px_rgba(0,0,0,0.05)]"
            >
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-6xl mb-10 group-hover:scale-125 transition-transform duration-500 origin-left">{item.icon}</div>
              <h3 className="text-4xl font-display font-black text-black mb-6 group-hover:text-primary transition-colors tracking-tighter uppercase">{item.title}</h3>
              <p className="font-mono text-xs text-black/40 tracking-widest leading-loose group-hover:text-black transition-colors uppercase font-black italic line-clamp-3">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
