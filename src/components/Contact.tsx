'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const socialLinks = [
  { name: 'EMAIL', href: 'mailto:karthickrajabm@gmail.com', color: '#000000', detail: 'karthickrajabm@gmail.com' },
  { name: 'PHONE', href: 'tel:9842932849', color: '#000000', detail: '+91 9842932849' },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="section-pad relative overflow-hidden bg-bg py-32 md:py-64" ref={ref}>
      <div className="absolute bottom-0 right-0 w-1/4 h-1/4 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        {/* Heading */}
        <motion.p
           initial={{ opacity: 0, y: 20 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           className="font-mono text-[10px] text-primary uppercase tracking-[0.5em] font-black mb-6"
        >
          Collaborate // OPEN
        </motion.p>
        <motion.h2
           initial={{ opacity: 0, y: 30 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.8 }}
           className="text-[12vw] sm:text-[10vw] font-display font-black leading-[0.8] mb-12 uppercase tracking-tighter"
        >
          LET&apos;S <span className="text-primary italic">BUILD</span> TOGETHER
        </motion.h2>
        <p className="text-black/60 max-w-xl text-xl leading-relaxed font-black uppercase text-center mb-24">
          I architect scalable SaaS products and high-fidelity digital systems. Reach out with your vision.
        </p>

        {/* Social Links */}
        <div className="flex flex-col gap-6 items-center w-full">
          {socialLinks.map((link, i) => (
            <motion.a
               key={link.name}
               href={link.href}
               target="_blank"
               rel="noopener noreferrer"
               initial={{ opacity: 0, y: 20 }}
               animate={inView ? { opacity: 1, y: 0 } : {}}
               transition={{ delay: i * 0.1 + 0.3 }}
               className="font-display font-black text-5xl md:text-8xl text-black/20 hover:text-black transition-all duration-500 flex flex-col md:flex-row items-center gap-2 md:gap-6 group relative"
            >
              <span className="font-mono text-[10px] text-black/50 md:text-black/40 font-black tracking-widest block md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 md:-translate-x-4 md:group-hover:translate-x-0">{link.detail || 'CONNECT'}</span>
              <span className="z-10">{link.name}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
