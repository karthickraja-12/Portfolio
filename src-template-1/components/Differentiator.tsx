'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const differentiators = [
  {
    icon: '🎯',
    title: 'Real-World Focus',
    desc: 'Every project I build solves an actual problem — not a tutorial exercise.',
  },
  {
    icon: '⚡',
    title: 'Full-Stack Ownership',
    desc: 'From database schema to pixel-perfect UI, I own the entire product.',
  },
  {
    icon: '🚀',
    title: 'Production-Ready',
    desc: 'I deploy to real infrastructure with monitoring, security & scalability in mind.',
  },
  {
    icon: '🤖',
    title: 'AI Integration',
    desc: 'I build AI-powered features, not just static CRUD apps.',
  },
];

export default function Differentiator() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section className="section-pad relative overflow-hidden" ref={ref}>
      {/* Parallax orb */}
      <motion.div
        style={{
          y,
          background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, rgba(37,99,235,0.08) 40%, transparent 70%)',
        }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Big statement */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight">
            <span className="text-white/20">I build</span>{' '}
            <span className="gradient-text">real products</span>
            <br />
            <span className="text-white/20">not just</span>{' '}
            <span className="text-white">projects.</span>
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="mt-6 text-white/50 text-lg max-w-2xl mx-auto"
          >
            Most developers build what tutorials teach. I build what clients need.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {differentiators.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.04, y: -6 }}
              className="glass-card p-6 text-center group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
              <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
