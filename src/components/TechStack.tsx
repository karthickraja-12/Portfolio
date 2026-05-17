'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const techs = [
  { name: 'REACT', icon: '⚛️', color: '#ff4d4d' },
  { name: 'NEXT.JS', icon: '▲', color: '#000000' },
  { name: 'TYPESCRIPT', icon: 'TS', color: '#3178C6' },
  { name: 'NODE.JS', icon: '🟢', color: '#68A063' },
  { name: 'MONGODB', icon: '🍃', color: '#47A248' },
  { name: 'POSTGRES', icon: '🐘', color: '#336791' },
  { name: 'REDIS', icon: '⚡', color: '#DC382D' },
  { name: 'DOCKER', icon: '🐳', color: '#2496ED' },
  { name: 'AWS', icon: '☁️', color: '#FF9900' },
  { name: 'PYTHON', icon: '🐍', color: '#F7CC42' },
  { name: 'GRAPHQL', icon: '◈', color: '#E10098' },
  { name: 'TRPC', icon: '⚡', color: '#2596be' },
];

export default function TechStack() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="stack" className="section-pad relative overflow-hidden bg-bg py-32 md:py-64" ref={ref}>
      <div className="absolute left-0 bottom-0 w-1/4 h-1/4 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 mb-20 md:mb-40 text-center">
        <motion.p
           initial={{ opacity: 0, y: 20 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           className="font-mono text-[10px] text-primary uppercase tracking-[0.5em] font-black mb-6"
        >
          Tech Arsenal // STACK
        </motion.p>
        <motion.h2
           initial={{ opacity: 0, y: 30 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           transition={{ delay: 0.1 }}
           className="text-7xl sm:text-9xl font-display font-black leading-none uppercase tracking-tighter text-black"
        >
          CURATED STACK
        </motion.h2>
      </div>

      {/* Kinetic Marquee 1 */}
      <div className="flex flex-col gap-12 overflow-hidden py-10">
        <div className="kinetic-marquee flex gap-12 w-fit whitespace-nowrap">
           {[...techs, ...techs].map((tech, i) => (
             <div
                key={i}
                className="group relative flex items-center justify-center h-20 sm:h-24 px-8 sm:px-10 bg-white border-2 border-black transition-all duration-500 hover:bg-primary rounded-[20px] hover:-translate-y-2 hover:shadow-[10px_10px_0px_rgba(0,0,0,0.05)] cursor-none"
              >
                <div className="flex items-center gap-4 relative z-10 transition-transform duration-500 group-hover:scale-95">
                  <span className="text-2xl sm:text-4xl font-display font-black text-black group-hover:text-white transition-all tracking-tighter">
                    {tech.name}
                  </span>
                  <span className="text-xl sm:text-3xl grayscale opacity-20 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500">
                     {tech.icon}
                  </span>
                </div>
                <div className="absolute bottom-2 left-4 font-mono text-[8px] text-black/10 uppercase group-hover:text-white/20 transition-colors font-black tracking-widest italic">
                    #0{i % techs.length + 1}
                </div>
              </div>
           ))}
        </div>

        {/* Kinetic Marquee 2 (Reverse) */}
        <div className="kinetic-marquee flex gap-12 w-fit whitespace-nowrap [animation-direction:reverse]">
           {[...techs, ...techs].reverse().map((tech, i) => (
             <div
                key={i}
                className="group relative flex items-center justify-center h-20 sm:h-24 px-8 sm:px-10 bg-white border-2 border-black transition-all duration-500 hover:bg-primary rounded-[20px] hover:translate-y-2 hover:shadow-[10px_10px_0px_rgba(0,0,0,0.05)]"
              >
                <div className="flex items-center gap-4 relative z-10 transition-transform duration-500 group-hover:scale-95">
                  <span className="text-2xl sm:text-4xl font-display font-black text-black group-hover:text-white transition-all tracking-tighter">
                    {tech.name}
                  </span>
                  <span className="text-xl sm:text-3xl grayscale opacity-20 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500">
                     {tech.icon}
                  </span>
                </div>
                 <div className="absolute top-2 left-4 font-mono text-[8px] text-black/10 uppercase group-hover:text-white/20 transition-colors font-black tracking-widest italic">
                    #0{i % techs.length + 1}
                </div>
              </div>
           ))}
        </div>
      </div>
    </section>
  );
}
