'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const techStack = [
  { name: 'React', icon: '⚛️', color: '#61DAFB', category: 'Frontend' },
  { name: 'Next.js', icon: '▲', color: '#ffffff', category: 'Frontend' },
  { name: 'TypeScript', icon: 'TS', color: '#3178C6', category: 'Language' },
  { name: 'Node.js', icon: '🟢', color: '#68A063', category: 'Backend' },
  { name: 'Python', icon: '🐍', color: '#F7CC42', category: 'Backend' },
  { name: 'PostgreSQL', icon: '🐘', color: '#336791', category: 'Database' },
  { name: 'MongoDB', icon: '🍃', color: '#47A248', category: 'Database' },
  { name: 'Redis', icon: '⚡', color: '#DC382D', category: 'Database' },
  { name: 'AWS', icon: '☁️', color: '#FF9900', category: 'Cloud' },
  { name: 'Docker', icon: '🐳', color: '#2496ED', category: 'DevOps' },
  { name: 'Tailwind', icon: '🎨', color: '#06B6D4', category: 'Frontend' },
  { name: 'GraphQL', icon: '◈', color: '#E10098', category: 'API' },
];

const categories = ['All', 'Frontend', 'Backend', 'Database', 'Cloud', 'DevOps', 'Language', 'API'];

export default function TechStack() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="stack" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-mono font-semibold text-cyan-400 tracking-widest uppercase mb-4 px-3 py-1 bg-cyan-500/10 rounded-full border border-cyan-500/20">
            Tech Arsenal
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Tools I{' '}
            <span className="gradient-text">Build With</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto">
            A curated set of technologies I use to build production-grade applications
          </p>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {techStack.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.05 + 0.2, duration: 0.5 }}
              whileHover={{ scale: 1.08, y: -6 }}
              className="glass-card p-4 flex flex-col items-center gap-3 cursor-default group relative overflow-hidden"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"
                style={{ background: `${tech.color}15` }}
              />

              {/* Icon */}
              <div
                className="text-2xl sm:text-3xl font-bold font-mono group-hover:scale-110 transition-transform duration-300"
                style={{ color: tech.color, textShadow: `0 0 20px ${tech.color}60` }}
              >
                {tech.icon}
              </div>

              {/* Name */}
              <span className="text-xs font-semibold text-white/70 group-hover:text-white transition-colors text-center">
                {tech.name}
              </span>

              {/* Category badge */}
              <span
                className="text-[10px] px-2 py-0.5 rounded-full font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: tech.color, background: `${tech.color}20` }}
              >
                {tech.category}
              </span>

              {/* Bottom glow line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(to right, transparent, ${tech.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
