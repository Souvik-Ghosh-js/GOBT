'use client';

import { motion } from 'framer-motion';
import { Search, Lightbulb, Zap, BarChart2 } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Understand the Business',
    color: 'cyan',
    description:
      "We don't jump into coding. We deeply understand your revenue model, customers, and pain points before writing a single line.",
    bullets: ['Revenue model analysis', 'Customer journey mapping', 'Pain point identification'],
  },
  {
    number: '02',
    icon: Lightbulb,
    title: 'Plan Smart (Not Overcomplicated)',
    color: 'blue',
    description:
      'We design solutions that are simple, scalable, and cost-efficient — no bloat, no unnecessary complexity.',
    bullets: ['Lean architecture design', 'Technology selection', 'Cost-optimized planning'],
  },
  {
    number: '03',
    icon: Zap,
    title: 'Build Fast',
    color: 'purple',
    description:
      'Agile sprints, rapid iterations, and continuous feedback loops ensure you see progress every week — not every quarter.',
    bullets: ['Weekly sprint delivery', 'Continuous integration', 'Real-time feedback loops'],
  },
  {
    number: '04',
    icon: BarChart2,
    title: 'Launch & Improve',
    color: 'green',
    description:
      "We don't just deliver and disappear. We help you optimize, scale, and continuously improve performance after launch.",
    bullets: ['Post-launch optimization', 'Performance monitoring', 'Continuous scaling'],
  },
];

const colorMap: Record<string, { border: string; icon: string; badge: string; glow: string; bar: string }> = {
  cyan: {
    border: 'border-cyan-500/20',
    icon: 'text-cyan-400 bg-cyan-500/10',
    badge: 'text-cyan-400 border-cyan-400/20 bg-cyan-400/5',
    glow: 'shadow-cyan-500/10',
    bar: 'from-cyan-500 to-blue-500',
  },
  blue: {
    border: 'border-blue-500/20',
    icon: 'text-blue-400 bg-blue-500/10',
    badge: 'text-blue-400 border-blue-400/20 bg-blue-400/5',
    glow: 'shadow-blue-500/10',
    bar: 'from-blue-500 to-purple-500',
  },
  purple: {
    border: 'border-purple-500/20',
    icon: 'text-purple-400 bg-purple-500/10',
    badge: 'text-purple-400 border-purple-400/20 bg-purple-400/5',
    glow: 'shadow-purple-500/10',
    bar: 'from-purple-500 to-pink-500',
  },
  green: {
    border: 'border-emerald-500/20',
    icon: 'text-emerald-400 bg-emerald-500/10',
    badge: 'text-emerald-400 border-emerald-400/20 bg-emerald-400/5',
    glow: 'shadow-emerald-500/10',
    bar: 'from-emerald-500 to-teal-500',
  },
};

export default function HowWeWork() {
  return (
    <section id="work" className="section-padding relative overflow-hidden bg-[#030712]">
      <div className="orb w-80 h-80 bg-blue-600/8 bottom-0 left-0" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="tag mb-4 inline-block">Our Process</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text-2">How We</span>{' '}
            <span className="gradient-text">Work</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            A proven process that builds trust, reduces risk, and delivers results.
          </p>
        </motion.div>

        {/* Timeline layout */}
        <div className="relative">
          {/* Vertical line (desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/40 via-purple-500/40 to-transparent -translate-x-1/2" />

          <div className="space-y-16">
            {steps.map((step, i) => {
              const c = colorMap[step.color];
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  className={`relative flex flex-col md:flex-row ${isLeft ? '' : 'md:flex-row-reverse'} items-center gap-8`}
                >
                  {/* Card */}
                  <div className="md:w-5/12 w-full">
                    <div
                      className={`rounded-2xl p-7 bg-[#0f172a] border ${c.border} card-hover shadow-xl ${c.glow}`}
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${c.icon}`}>
                          <step.icon className="w-5 h-5" />
                        </div>
                        <span className={`text-xs font-mono font-bold px-3 py-1 rounded-full border ${c.badge}`}>
                          Step {step.number}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-4">{step.description}</p>
                      <ul className="space-y-2">
                        {step.bullets.map((b, j) => (
                          <li key={j} className="flex items-center gap-2 text-sm text-slate-300">
                            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${c.bar}`} />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex md:w-2/12 justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.3 }}
                      viewport={{ once: true }}
                      className={`w-12 h-12 rounded-full bg-gradient-to-br ${c.bar} flex items-center justify-center text-white font-bold text-sm z-10 shadow-lg`}
                    >
                      {step.number}
                    </motion.div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block md:w-5/12" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
