'use client';

import { motion } from 'framer-motion';
import { Rocket, Layers, RefreshCw, ArrowRight } from 'lucide-react';

const models = [
  {
    icon: Rocket,
    title: 'MVP Development',
    tag: 'For Startups',
    color: 'from-cyan-500 to-blue-500',
    border: 'border-cyan-500/20',
    glow: 'rgba(6,182,212,0.08)',
    description:
      'Launch your idea fast without burning runway. We build lean, validated MVPs that get you to market in weeks.',
    features: [
      'Core feature scope definition',
      'Rapid prototyping & iteration',
      'Launch-ready in 4–8 weeks',
      'Built for validation, not perfection',
    ],
    cta: 'Start MVP',
    popular: false,
  },
  {
    icon: Layers,
    title: 'Full Product Development',
    tag: 'Most Popular',
    color: 'from-blue-500 to-purple-500',
    border: 'border-blue-500/30',
    glow: 'rgba(59,130,246,0.12)',
    description:
      'End-to-end product engineering from design to deployment. For businesses ready to build serious digital infrastructure.',
    features: [
      'Full-stack design & development',
      'System architecture planning',
      'Third-party integrations',
      'Scalable, production-grade code',
    ],
    cta: 'Build My Product',
    popular: true,
  },
  {
    icon: RefreshCw,
    title: 'Ongoing Support',
    tag: 'Post-Launch',
    color: 'from-purple-500 to-pink-500',
    border: 'border-purple-500/20',
    glow: 'rgba(139,92,246,0.08)',
    description:
      'We don\'t disappear after delivery. Continuous improvements, performance monitoring & feature roadmap execution.',
    features: [
      'Monthly feature sprints',
      'Performance monitoring',
      'Bug fixes & security patches',
      'Business growth consulting',
    ],
    cta: 'Get Support',
    popular: false,
  },
];

export default function Engagement() {
  return (
    <section id="engagement" className="section-padding relative overflow-hidden bg-[#030712]">
      <div className="orb w-96 h-96 bg-purple-600/6 top-0 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="tag mb-4 inline-block">How We Engage</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text-2">Engagement</span>{' '}
            <span className="gradient-text">Models</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Choose the model that fits your stage. We adapt — from lean MVPs to full product suites.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {models.map((model, i) => (
            <motion.div
              key={model.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              viewport={{ once: true }}
              className={`relative rounded-2xl bg-[#0f172a] border ${model.border} p-7 flex flex-col card-hover`}
              style={{ boxShadow: `0 0 50px ${model.glow}` }}
            >
              {model.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 text-xs font-bold text-white bg-gradient-to-r from-blue-500 to-purple-500 rounded-full shadow-lg">
                    ⭐ Most Popular
                  </span>
                </div>
              )}

              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${model.color} flex items-center justify-center mb-5`}>
                <model.icon className="w-6 h-6 text-white" />
              </div>

              <span className={`text-xs font-semibold uppercase tracking-widest mb-2 bg-gradient-to-r ${model.color} bg-clip-text text-transparent`}>
                {model.tag}
              </span>

              <h3 className="text-xl font-bold text-white mb-3">{model.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">{model.description}</p>

              <ul className="space-y-2.5 mb-7 flex-1">
                {model.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${model.color} mt-1.5 shrink-0`} />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/918972297093?text=Hi%20GOBT%2C%20I%20am%20interested%20in%20your%20services"
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${model.popular
                    ? `bg-gradient-to-r ${model.color} text-white hover:opacity-90`
                    : `border ${model.border} text-slate-300 hover:text-white hover:border-current`
                  }`}
              >
                {model.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
