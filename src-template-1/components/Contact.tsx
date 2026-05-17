'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    color: '#ffffff',
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: '#0A66C2',
  },
  {
    name: 'Twitter/X',
    href: 'https://twitter.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    color: '#ffffff',
  },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      {/* Divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-mono font-semibold text-purple-400 tracking-widest uppercase mb-4 px-3 py-1 bg-purple-500/10 rounded-full border border-purple-500/20">
            Let&apos;s Work Together
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Got a project in{' '}
            <span className="gradient-text">mind?</span>
          </h2>
          <p className="text-white/50 max-w-lg mx-auto">
            I&apos;m available for freelance projects, SaaS collaborations, and full-time opportunities.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="glass-card p-8 md:p-10"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {['name', 'email'].map((field) => (
                <div key={field} className="relative">
                  <motion.label
                    htmlFor={`contact-${field}`}
                    className={`absolute left-4 transition-all duration-300 pointer-events-none text-sm ${
                      focused === field || formData[field as keyof typeof formData]
                        ? '-top-2.5 text-xs text-purple-400 bg-[#050508] px-1'
                        : 'top-3.5 text-white/40'
                    }`}
                  >
                    {field.charAt(0).toUpperCase() + field.slice(1)}
                  </motion.label>
                  <input
                    id={`contact-${field}`}
                    type={field === 'email' ? 'email' : 'text'}
                    value={formData[field as keyof typeof formData]}
                    onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                    onFocus={() => setFocused(field)}
                    onBlur={() => setFocused(null)}
                    required
                    className="w-full bg-black/20 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm outline-none focus:border-purple-500/50 focus:bg-white/5 transition-all duration-300 appearance-none selection:bg-purple-500/30"
                  />
                </div>
              ))}
            </div>

            {/* Message */}
            <div className="relative">
              <motion.label
                htmlFor="contact-message"
                className={`absolute left-4 transition-all duration-300 pointer-events-none text-sm ${
                  focused === 'message' || formData.message
                    ? '-top-2.5 text-xs text-purple-400 bg-[#050508] px-1'
                    : 'top-3.5 text-white/40'
                }`}
              >
                Message
              </motion.label>
              <textarea
                id="contact-message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
                required
                rows={5}
                className="w-full bg-black/20 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm outline-none focus:border-purple-500/50 focus:bg-white/5 transition-all duration-300 resize-none appearance-none selection:bg-purple-500/30 font-sans"
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              id="contact-submit-btn"
              className="w-full py-4 rounded-xl font-semibold text-base bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg hover:shadow-purple-500/30 transition-all duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10">
                {sent ? '✅ Message Sent!' : 'Send Message →'}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.button>
          </form>

          {/* Social Links */}
          <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-center gap-4">
            <span className="text-sm text-white/30">Or reach out via</span>
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  title={link.name}
                  className="p-2.5 rounded-xl border border-white/10 hover:border-white/30 text-white/50 hover:text-white transition-all duration-300"
                  style={{ color: link.color }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
