'use client';

import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

const comparisons = [
  { others: 'Build exactly what you ask (right or wrong)', gobt: 'Think like a founder first' },
  { others: 'High agency fees & hidden costs', gobt: 'Startup-friendly transparent pricing' },
  { others: 'Slow delivery (months for basic apps)', gobt: 'MVPs in weeks, not months' },
  { others: 'Disappear after delivery', gobt: 'Ongoing support & scaling' },
  { others: 'No business context or ROI focus', gobt: 'Every decision focused on your ROI' },
  { others: 'One-size-fits-all templates', gobt: 'Custom built for your use case' },
];

const metrics = [
  { value: '25+', label: 'Products Shipped', sub: 'Across 5 verticals' },
  { value: '3x', label: 'Faster Delivery', sub: 'vs. traditional agencies' },
  { value: '60%', label: 'Cost Savings', sub: 'Without quality tradeoffs' },
  { value: '100%', label: 'Business Focus', sub: 'ROI-first development' },
];

export default function WhyUs() {
  return (
    <section id="why" className="section-padding relative overflow-hidden bg-[#030712]">
      <div className="orb w-96 h-96 bg-cyan-600/6 top-0 left-0" />
      <div className="orb w-80 h-80 bg-purple-600/6 bottom-0 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="tag mb-4 inline-block">Why GOBT</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text-2">What Makes Us</span>{' '}
            <span className="gradient-text">Different</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            We're not your typical outsourcing company. We're your technical co-founders.
          </p>
        </motion.div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden border border-[#1e293b] mb-16"
        >
          {/* Header */}
          <div className="grid grid-cols-2 bg-[#0f172a]">
            <div className="p-5 text-center font-bold text-slate-400 border-r border-[#1e293b] flex items-center justify-center gap-2">
              <X className="w-4 h-4 text-red-400" />
              <span>Other Agencies</span>
            </div>
            <div className="p-5 text-center font-bold text-cyan-400 flex items-center justify-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>GOBT</span>
            </div>
          </div>

          {/* Rows */}
          {comparisons.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 border-t border-[#1e293b] hover:bg-[#0f172a]/50 transition-colors"
            >
              <div className="p-5 flex items-start gap-3 border-r border-[#1e293b]">
                <X className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                <span className="text-slate-400 text-sm">{row.others}</span>
              </div>
              <div className="p-5 flex items-start gap-3">
                <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span className="text-slate-200 text-sm font-medium">{row.gobt}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-2xl bg-[#0f172a] border border-[#1e293b] card-hover"
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">{m.value}</div>
              <div className="text-white font-semibold text-sm mb-1">{m.label}</div>
              <div className="text-slate-500 text-xs">{m.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
