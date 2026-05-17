'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { value: '5+', label: 'Shipped' },
  { value: '100%', label: 'Real focus' },
  { value: '3+', label: 'Products' },
  { value: '∞', label: 'Curiosity' },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-pad relative overflow-hidden bg-white py-32 md:py-64 border-y-4 border-black" ref={ref}>
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-20 items-center">
        {/* Designer Sidebar (Vertical Text) */}
        <div className="hidden md:flex col-span-1 h-full items-center justify-center">
          <p className="font-mono text-[10px] text-black/20 uppercase tracking-[1em] rotate-90 whitespace-nowrap font-black">
            ABOUT • ME • STORY
          </p>
        </div>

        {/* Text Content */}
        <div className="col-span-1 md:col-span-11 lg:col-span-7">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
            className="text-[10vw] sm:text-[8vw] font-display font-black leading-[0.8] mb-12 uppercase tracking-tighter"
          >
            I build <span className="text-primary italic">real products</span>,<br />
            not just projects.
          </motion.h2>

          <div className="space-y-8 max-w-2xl text-2xl text-black/60 leading-relaxed font-black uppercase tracking-tighter">
            <p>
              I&apos;m a <span className="text-black font-bold underline decoration-primary decoration-2 underline-offset-[10px]">Full Stack & Software Developer</span> focused on
              building applications that solve actual problems. Most builders build tutorials — I architect
              scalable SaaS and high-performance digital systems.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={inView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="mt-10 h-[4px] w-full bg-black/10 origin-left"
          />

          <div className="mt-12 flex flex-wrap gap-x-20 gap-y-12">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className="font-display font-black text-7xl text-primary tracking-tighter italic">{stat.value}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-black/40 font-black">STAT // {stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Designer Visual (Art Block) */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="col-span-12 lg:col-span-4"
        >
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/10 rounded-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500 blur-xl opacity-0 group-hover:opacity-100" />
            <div className="aspect-[4/5] bg-bg border-4 border-black relative z-10 p-10 flex flex-col justify-end overflow-hidden group rounded-[40px]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="absolute bottom-1/2 left-0 w-full h-[4px] bg-black/5" />
              <div className="font-display font-black text-8xl text-outline mb-4">DEV</div>
              <div className="font-display font-black text-8xl text-primary group-hover:translate-x-4 transition-transform duration-500 uppercase tracking-tighter">ART.</div>
              <div className="mt-6 font-mono text-[10px] text-black/30 leading-loose font-black tracking-widest">
                001 // REACT ARCHITECTURE <br />
                002 // NODE.js SCALE <br />
                003 // AI INTEGRATION <br />
                004 // AWS CLOUD OPS
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
