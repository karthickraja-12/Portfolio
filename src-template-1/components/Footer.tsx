'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative py-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm text-white/30">
          © {new Date().getFullYear()} — Built with{' '}
          <span className="text-purple-400">Next.js</span> &{' '}
          <span className="text-blue-400">Three.js</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-white/30">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Available for work
        </div>
        <motion.a
          href="#"
          whileHover={{ scale: 1.05 }}
          className="text-xl font-bold font-mono gradient-text"
        >
          &lt;Dev/&gt;
        </motion.a>
      </div>
    </footer>
  );
}
