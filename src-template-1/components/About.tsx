'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: '5+', label: 'Projects Shipped' },
  { value: '3+', label: 'SaaS Products' },
  { value: '100%', label: 'Real-World Focus' },
  { value: '∞', label: 'Curiosity' },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-pad relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute left-0 top-0 w-96 h-96 bg-purple-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-blue-600/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="inline-block text-xs font-mono font-semibold text-purple-400 tracking-widest uppercase mb-4 px-3 py-1 bg-purple-500/10 rounded-full border border-purple-500/20"
            >
              About Me
            </motion.span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              I build{' '}
              <span className="gradient-text">real products</span>,<br />
              not just projects.
            </h2>

            <div className="space-y-4 text-white/60 text-base leading-relaxed">
              <p>
                I&apos;m a <span className="text-white font-medium">Full Stack Developer</span> focused on
                building real-world applications that solve practical problems.
              </p>
              <p>
                I&apos;ve worked on <span className="text-purple-400 font-medium">SaaS products</span>,{' '}
                <span className="text-blue-400 font-medium">AI-powered platforms</span>, and{' '}
                <span className="text-cyan-400 font-medium">data-driven systems</span>. I build complete
                solutions from frontend to backend to deployment.
              </p>
              <p>
                My focus is on shipping production-grade code that scales — with clean architecture,
                performance optimization, and real user impact.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              {['React', 'Node.js', 'Next.js', 'TypeScript', 'PostgreSQL', 'AWS'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-xs font-mono font-medium text-purple-300 bg-purple-500/10 border border-purple-500/20 rounded-lg hover:bg-purple-500/20 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="glass-card p-6 text-center group cursor-default"
              >
                <div className="text-4xl font-black gradient-text mb-2 group-hover:scale-110 transition-transform">
                  {stat.value}
                </div>
                <div className="text-sm text-white/50 font-medium">{stat.label}</div>
              </motion.div>
            ))}

            {/* Code snippet card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="glass-card col-span-2 p-5 font-mono text-xs leading-relaxed"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-2 text-white/30 text-xs">developer.ts</span>
              </div>
              <pre className="text-white/70 overflow-auto">
{`const developer = {
  name: "Full Stack Dev",
  focus: "Real-World Products",
  loves: ["SaaS", "AI", "Scale"],
  available: true, // 🚀
};`}
              </pre>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
