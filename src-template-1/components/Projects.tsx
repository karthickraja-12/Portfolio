'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Website',
    description: 'A responsive e-commerce web application with modern UI and seamless shopping experience.',
    features: ['Product listing', 'Add to cart', 'Responsive design'],
    future: ['Authentication', 'Payment Gateway', 'Backend API', 'Order Management'],
    link: 'https://e-commerce-gift-ye6j.vercel.app/',
    tags: ['React', 'Vercel', 'CSS'],
    color: '#7c3aed',
    gradient: 'from-purple-600 to-blue-600',
    emoji: '🛒',
  },
  {
    id: 2,
    title: 'PhotoQR (SaaS)',
    description: 'A SaaS platform that generates unique QR codes for photography events, enabling seamless photo delivery to guests via WhatsApp.',
    features: ['QR Code Generation', 'WhatsApp Integration', 'Event Management', 'AWS S3 Storage'],
    future: ['Stripe Billing', 'Analytics Dashboard', 'Multi-studio Support'],
    link: '#',
    tags: ['Next.js', 'AWS', 'Node.js', 'DynamoDB'],
    color: '#06b6d4',
    gradient: 'from-cyan-600 to-blue-600',
    emoji: '📸',
  },
  {
    id: 3,
    title: 'AI Invitation Website',
    description: 'A premium digital invitation platform powered by AI — users input details and get stunning, animated wedding invitations with cinematic 3D scroll effects.',
    features: ['AI-Powered Parsing', '5 Unique Templates', 'Scroll-Based Animations', '3D Effects'],
    future: ['Payment Integration', 'Custom Domain', 'PDF Export'],
    link: '#',
    tags: ['Next.js', 'GSAP', 'Three.js', 'AI'],
    color: '#f59e0b',
    gradient: 'from-amber-500 to-orange-600',
    emoji: '✨',
  },
  {
    id: 4,
    title: 'CarbonPulse',
    description: 'A data-driven platform for tracking and visualizing carbon footprint metrics across organizations, providing actionable sustainability insights.',
    features: ['Real-time Metrics', 'Data Visualization', 'Carbon Offset Tracking', 'Reports'],
    future: ['API Integrations', 'ML Predictions', 'Team Collaboration'],
    link: '#',
    tags: ['React', 'Python', 'PostgreSQL', 'Charts'],
    color: '#10b981',
    gradient: 'from-emerald-600 to-teal-600',
    emoji: '🌱',
  },
  {
    id: 5,
    title: 'Attendance System',
    description: 'A smart attendance management system for institutions with QR-code-based check-ins, real-time tracking, and detailed analytics.',
    features: ['QR Check-in', 'Real-time Tracking', 'Analytics & Reports', 'Role Management'],
    future: ['Face Recognition', 'Mobile App', 'API Access'],
    link: '#',
    tags: ['Node.js', 'MongoDB', 'React', 'QR Code'],
    color: '#3b82f6',
    gradient: 'from-blue-600 to-indigo-600',
    emoji: '📋',
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1 + 0.2, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setMousePos({ x: 0, y: 0 }); }}
      style={{
        transform: hovered
          ? `perspective(1000px) rotateX(${mousePos.y * -8}deg) rotateY(${mousePos.x * 8}deg) translateZ(10px)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        transition: hovered ? 'transform 0.1s ease' : 'transform 0.5s ease',
      }}
      className="glass-card p-6 flex flex-col gap-5 relative overflow-hidden cursor-default"
    >
      {/* Hover shimmer */}
      <div
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${(mousePos.x + 0.5) * 100}% ${(mousePos.y + 0.5) * 100}%, ${project.color}15, transparent 60%)`,
        }}
      />

      {/* Top glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(to right, transparent, ${project.color}80, transparent)` }}
      />

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
            style={{ background: `${project.color}20`, border: `1px solid ${project.color}40` }}
          >
            {project.emoji}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">{project.title}</h3>
            <div className="flex flex-wrap gap-1 mt-1">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] px-2 py-0.5 rounded font-mono font-medium"
                  style={{ color: project.color, background: `${project.color}15` }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {project.link !== '#' && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 group p-2 rounded-lg border border-white/10 hover:border-white/30 transition-colors"
          >
            <svg className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        )}
      </div>

      {/* Description */}
      <p className="text-sm text-white/55 leading-relaxed">{project.description}</p>

      {/* Features */}
      <div>
        <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Features</p>
        <div className="flex flex-wrap gap-2">
          {project.features.map((f) => (
            <span key={f} className="flex items-center gap-1 text-xs text-white/70">
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: project.color }} />
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Future */}
      <div>
        <p className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-2">
          🚀 Roadmap
        </p>
        <div className="flex flex-wrap gap-2">
          {project.future.map((f) => (
            <span
              key={f}
              className="text-[10px] px-2 py-1 rounded border border-dashed border-white/15 text-white/40"
            >
              + {f}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <motion.a
        href={project.link !== '#' ? project.link : undefined}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-auto py-2.5 rounded-xl text-sm font-semibold text-center bg-gradient-to-r ${project.gradient} opacity-80 hover:opacity-100 transition-all duration-300 hover:shadow-lg`}
        style={{ boxShadow: hovered ? `0 8px 30px ${project.color}30` : 'none' }}
        whileHover={{ scale: 1.02 }}
      >
        {project.link !== '#' ? 'Live Demo →' : 'Coming Soon'}
      </motion.a>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" className="section-pad relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-mono font-semibold text-blue-400 tracking-widest uppercase mb-4 px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Featured{' '}
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto">
            Real products I&apos;ve designed, built, and shipped — from idea to production
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
