'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'E-COMMERCE SITE',
    description: 'MODERN SHOPPING FLOW WITH SEAMLESS UI. BUILT FOR SCALE PACKED WITH PREMIUM ANIMATIONS.',
    link: 'https://fashion-store-demo-pi.vercel.app/',
    tags: ['REACT', 'NEXTJS'],
    color: '#ff4d4d',
  },
  {
    id: 2,
    title: 'PHOTOQR SAAS',
    description: 'WHATSAPP-DRIVEN QR EVENT DELIVERY. REVOLUTIONIZING PHOTO DELIVERY AT SCALE.',
    link: 'https://photoqr.vercel.app/',
    tags: ['AWS', 'NODEJS'],
    color: '#3498db',
  },
  {
    id: 3,
    title: 'AI INVITATIONS',
    description: 'CINEMATIC 3D SCROLL EXPERIENCES DRIVEN BY AI-PARSED DATA.',
    link: 'https://lokesh-kowsalya-invitation.vercel.app/',
    tags: ['THREE.JS', 'AI'],
    color: '#ff4d4d',
  },
  {
    id: 4,
    title: 'CARBON SENSE',
    description: 'REAL-TIME DATA VISUALIZATION FOR GLOBAL CARBON FOOTPRINT METRICS.',
    link: 'https://carbon-sence-eurr.vercel.app/',
    tags: ['FASTAPI', 'REACT'],
    color: '#10b981',
  },
  {
    id: 5,
    title: 'ALBUMFLOW AI',
    description: 'PRECISION CLIENT GALLERIES AND AUTOMATED ARCHIVAL SYNCHRONIZATION FOR MODERN PHOTOGRAPHY STUDIOS.',
    link: 'https://albummflow.vercel.app/',
    tags: ['NEXTJS', 'SUPABASE'],
    color: '#a855f7',
  },
];

function Card({ project, i }: { project: typeof projects[0]; i: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px -10% 0px' });

  return (
    <motion.a
      ref={ref}
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: i * 0.1 }}
      className="group relative block w-full py-20 border-b border-black/10 hover:bg-white transition-all duration-500 cursor-pointer"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
        <div className="col-span-12 md:col-span-1">
          <span className="font-display font-black text-4xl text-black/10 transition-colors group-hover:text-primary">
            0{i + 1}
          </span>
        </div>

        <div className="col-span-12 md:col-span-7">
           <h3 className="text-5xl md:text-8xl font-display font-black leading-none uppercase tracking-tighter text-black group-hover:translate-x-4 transition-transform duration-500">
             {project.title}
           </h3>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              {project.tags.map(tag => (
                <span key={tag} className="font-mono text-[10px] text-primary uppercase font-black tracking-widest bg-primary/10 px-3 py-1 rounded">
                  {tag}
                </span>
              ))}
              <span className="font-mono text-[10px] text-black/30 group-hover:text-primary transition-colors font-black tracking-widest uppercase flex items-center gap-1">
                ↗ {project.link.replace('https://', '').replace('/', '')}
              </span>
            </div>
        </div>

        <div className="col-span-12 md:col-span-4 md:text-right mt-4 md:mt-0 flex flex-col items-start md:items-end gap-3">
           <p className="text-sm font-medium text-black/50 leading-relaxed group-hover:text-black transition-colors uppercase">
             {project.description}
           </p>
           <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-black/10 text-[9px] font-mono font-black tracking-widest text-black/60 group-hover:bg-black group-hover:text-white group-hover:border-black transition-all duration-300 uppercase">
             Click Me ↗
           </span>
        </div>
      </div>

      {/* Floating Hover Visual */}
      <div className="hidden lg:block absolute top-1/2 left-2/3 h-[300px] aspect-[4/3] bg-primary/20 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10 blur-3xl rounded-full" />
    </motion.a>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="bg-bg py-32 md:py-64" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 mb-20 md:mb-40">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="max-w-3xl">
            <motion.p
               initial={{ opacity: 0, y: 20 }}
               animate={inView ? { opacity: 1, y: 0 } : {}}
               className="font-mono text-[10px] text-primary uppercase tracking-[0.4em] font-black mb-6"
            >
              Curated Archive // WORKS
            </motion.p>
            <motion.h2
               initial={{ opacity: 0, y: 30 }}
               animate={inView ? { opacity: 1, y: 0 } : {}}
               transition={{ delay: 0.1 }}
               className="text-6xl md:text-9xl font-display font-black leading-[0.75] uppercase tracking-tighter"
            >
              SELECTED <br />
              <span className="text-primary italic">DIGITAL</span> WORK
            </motion.h2>
          </div>
          <div className="text-mono text-[10px] text-black/20 font-black uppercase tracking-[0.5em] text-right hidden md:block">
             [ SAAS • DESIGN • DEV ] <br />
             ARCHITECTURE EDITION
          </div>
        </div>
      </div>

      <div className="border-t border-black/10">
        {projects.map((project, i) => (
          <Card key={project.id} project={project} i={i} />
        ))}
      </div>
    </section>
  );
}
