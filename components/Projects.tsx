'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronDown } from 'lucide-react';

const projects = [
  {
    id: 'pizzahap',
    emoji: '🍕',
    name: 'PizzaHap',
    tagline: 'From Idea to Orders',
    category: 'Food & Restaurant',
    color: 'from-orange-500 to-red-500',
    border: 'border-orange-500/20',
    glow: 'rgba(249,115,22,0.08)',
    problem:
      'Local restaurants had no proper online ordering system — losing revenue to expensive third-party platforms.',
    solution:
      'We built a full-stack food ordering platform with live order tracking, admin dashboards, and a mobile-first UI.',
    features: ['Live order tracking', 'Admin dashboard', 'Mobile-first UI', 'Real-time notifications'],
    results: [
      { label: 'Order Efficiency', value: '↑ 40%' },
      { label: 'Commission Saved', value: '₹ 0 to 3rd Party' },
      { label: 'Profit Margin', value: '↑ Higher' },
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
  },
  {
    id: 'gharkamali',
    emoji: '🏡',
    name: 'Gharkamali',
    tagline: 'Local Services Made Easy',
    category: 'Home Services',
    color: 'from-blue-500 to-cyan-500',
    border: 'border-blue-500/20',
    glow: 'rgba(59,130,246,0.08)',
    problem:
      'Finding reliable home services was difficult, unorganized, and plagued by trust issues.',
    solution:
      'A marketplace connecting users with verified service providers featuring real-time booking and reviews.',
    features: ['Verified provider listings', 'Real-time booking', 'Review system', 'Location-based search'],
    results: [
      { label: 'Booking Speed', value: '3x Faster' },
      { label: 'User Trust', value: '↑ 90%' },
      { label: 'Operations', value: 'Simplified' },
    ],
    tags: ['Next.js', 'Express', 'MongoDB', 'Maps API'],
  },
  {
    id: 'mohini',
    emoji: '🎨',
    name: 'Mohini Printers',
    tagline: 'DIY Design Platform',
    category: 'Printing & Design',
    color: 'from-purple-500 to-pink-500',
    border: 'border-purple-500/20',
    glow: 'rgba(139,92,246,0.08)',
    problem:
      'Businesses needed professional designs but couldn\'t afford a dedicated designer for every marketing piece.',
    solution:
      'Built a Canva-like platform with templates, custom editing tools, and print-ready export capabilities.',
    features: ['Template library', 'Drag-and-drop editor', 'Print-ready exports', 'Brand kit management'],
    results: [
      { label: 'Design Cost', value: '↓ 80%' },
      { label: 'Time to Market', value: '10x Faster' },
      { label: 'SMB Empowered', value: '100s of Biz' },
    ],
    tags: ['React', 'Canvas API', 'Node.js', 'AWS S3'],
  },
  {
    id: 'gftd',
    emoji: '🎁',
    name: 'GFTD.in',
    tagline: 'Smart Gifting Platform',
    category: 'eCommerce',
    color: 'from-emerald-500 to-teal-500',
    border: 'border-emerald-500/20',
    glow: 'rgba(16,185,129,0.08)',
    problem:
      'Generic eCommerce platforms lacked a curated, emotional gifting experience that converts browsers to buyers.',
    solution:
      'A focused gifting platform with smart curation, smooth checkout flow, and a scalable backend.',
    features: ['Curated gifting collections', 'Smooth checkout', 'Gift personalization', 'Scalable backend'],
    results: [
      { label: 'User Engagement', value: '↑ 65%' },
      { label: 'Checkout Drop-off', value: '↓ 50%' },
      { label: 'Purchase Flow', value: 'Optimized' },
    ],
    tags: ['Next.js', 'Node.js', 'SQL Server', 'Azure'],
  },
];

export default function Projects() {
  const [expanded, setExpanded] = useState<string | null>('pizzahap');

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="orb w-96 h-96 bg-purple-600/6 top-1/2 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="tag mb-4 inline-block">Case Studies</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text-2">Products We've</span>{' '}
            <span className="gradient-text">Built</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Real businesses. Real problems. Real results.
          </p>
        </motion.div>

        <div className="space-y-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true }}
              className={`rounded-2xl border ${project.border} bg-[#0f172a] overflow-hidden cursor-pointer`}
              style={{ boxShadow: `0 0 40px ${project.glow}` }}
              onClick={() => setExpanded(expanded === project.id ? null : project.id)}
            >
              {/* Accordion header */}
              <div className="flex items-center justify-between p-6 gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{project.emoji}</span>
                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-xl font-bold text-white">{project.name}</h3>
                      <span
                        className="text-xs font-semibold px-2 py-0.5 rounded-full"
                        style={{
                          background: `linear-gradient(135deg, ${project.glow}, ${project.glow})`,
                          border: `1px solid ${project.border.replace('border-', '').replace('/20', '')}`,
                        }}
                      >
                        {project.category}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm mt-0.5">{project.tagline}</p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: expanded === project.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                </motion.div>
              </div>

              {/* Accordion body */}
              <AnimatePresence>
                {expanded === project.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-8 border-t border-[#1e293b]">
                      <div className="grid md:grid-cols-3 gap-6 mt-6">
                        {/* Problem & Solution */}
                        <div className="md:col-span-2 space-y-4">
                          <div>
                            <h4 className="text-xs font-semibold text-red-400 uppercase tracking-widest mb-2">Problem</h4>
                            <p className="text-slate-300 text-sm leading-relaxed">{project.problem}</p>
                          </div>
                          <div>
                            <h4 className="text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-2">Solution</h4>
                            <p className="text-slate-300 text-sm leading-relaxed">{project.solution}</p>
                          </div>
                          <div>
                            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Key Features</h4>
                            <div className="flex flex-wrap gap-2">
                              {project.features.map((f) => (
                                <span
                                  key={f}
                                  className="text-xs px-3 py-1 rounded-full bg-[#1e293b] text-slate-300 border border-[#334155]"
                                >
                                  {f}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Tech Stack</h4>
                            <div className="flex flex-wrap gap-2">
                              {project.tags.map((t) => (
                                <span
                                  key={t}
                                  className={`text-xs px-3 py-1 rounded-full bg-gradient-to-r ${project.color} text-white font-semibold`}
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Results */}
                        <div>
                          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Results</h4>
                          <div className="space-y-3">
                            {project.results.map((r) => (
                              <div
                                key={r.label}
                                className="p-4 rounded-xl bg-[#1e293b] border border-[#334155]"
                              >
                                <div className={`text-xl font-bold bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}>
                                  {r.value}
                                </div>
                                <div className="text-slate-400 text-xs mt-1">{r.label}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* More projects note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-slate-400 text-sm flex items-center justify-center gap-2">
            <ExternalLink className="w-4 h-4" />
            And many more projects across Food Tech, eCommerce, SaaS &amp; Home Services
          </p>
        </motion.div>
      </div>
    </section>
  );
}
