'use client';

import { motion } from 'framer-motion';
import { Cpu, Rocket, Leaf, Car, Ship, Brain, ShoppingCart, Home, Palette, Gift, Globe, ShieldCheck } from 'lucide-react';

const industries = [
  {
    icon: Cpu,
    label: 'IOT & Smart Systems',
    desc: 'Real-time monitoring, hardware-to-cloud integration & smart automation for factories and homes.',
    color: 'from-cyan-500 to-blue-500',
    border: 'border-cyan-500/20',
    glow: 'rgba(6,182,212,0.06)'
  },
  {
    icon: Brain,
    label: 'AI & Machine Learning',
    desc: 'Custom LLMs, predictive analytics & pattern recognition to automate complex decision-making processes.',
    color: 'from-blue-500 to-indigo-500',
    border: 'border-blue-500/20',
    glow: 'rgba(59,130,246,0.06)'
  },
  {
    icon: Rocket,
    label: 'Space & Aviation',
    desc: 'Ground station software, telemetry processing & robust mission-critical systems for the next frontier.',
    color: 'from-indigo-500 to-purple-500',
    border: 'border-indigo-500/20',
    glow: 'rgba(99,102,241,0.06)'
  },
  {
    icon: Leaf,
    label: 'Agri-Tech',
    desc: 'Precision farming tools, crop yield monitoring & soil health data analysis via IoT sensors.',
    color: 'from-emerald-500 to-teal-500',
    border: 'border-emerald-500/20',
    glow: 'rgba(16,185,129,0.06)'
  },
  {
    icon: Car,
    label: 'Electric Vehicles (EV)',
    desc: 'Battery management systems (BMS), charging infrastructure software & fleet management platforms.',
    color: 'from-yellow-500 to-orange-500',
    border: 'border-yellow-500/20',
    glow: 'rgba(234,179,8,0.06)'
  },
  {
    icon: Ship,
    label: 'Marine Tech',
    desc: 'Autonomous underwater vehicle control systems & marine data collection platforms.',
    color: 'from-blue-400 to-blue-600',
    border: 'border-blue-400/20',
    glow: 'rgba(96,165,250,0.06)'
  },
  {
    icon: ShieldCheck,
    label: 'Cybersecurity',
    desc: 'Secure communication protocols, threat detection systems & robust architectural hardening.',
    color: 'from-red-500 to-pink-500',
    border: 'border-red-500/20',
    glow: 'rgba(239,68,68,0.06)'
  },
  {
    icon: ShoppingCart,
    label: 'eCommerce & Retail',
    desc: 'Next-gen storefronts, dynamic inventory management & automated fulfillment pipelines.',
    color: 'from-pink-500 to-rose-500',
    border: 'border-pink-500/20',
    glow: 'rgba(236,72,153,0.06)'
  },
];

export default function Industries() {
  return (
    <section id="industries" className="section-padding relative overflow-hidden bg-[#030712] noise-overlay">
      <div className="orb w-96 h-96 bg-cyan-600/5 bottom-0 left-0" />
      <div className="orb w-80 h-80 bg-yellow-600/5 top-0 right-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="tag mb-4 inline-block">Domain Expertise</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text-2">Industries</span>{' '}
            <span className="gradient-text">We Serve</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Engineering solutions for the most complex challenges across the technological landscape.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className={`group relative rounded-2xl bg-[#0f172a] border ${ind.border} p-6 overflow-hidden cursor-default card-hover h-full`}
              style={{ boxShadow: `0 0 40px ${ind.glow}` }}
            >
              {/* Animated Background Icon */}
              <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.1] transition-opacity duration-500">
                <ind.icon className="w-32 h-32 rotate-12" />
              </div>

              <div className="relative z-10 h-full flex flex-col">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-gradient-to-br ${ind.color} group-hover:scale-110 transition-transform duration-300`}>
                  <ind.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {ind.label}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {ind.desc}
                </p>
                
                <div className="mt-auto pt-4 border-t border-[#1e293b]/50">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 group-hover:text-white transition-colors">
                    Explore Solutions →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
