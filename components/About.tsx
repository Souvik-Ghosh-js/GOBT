'use client';

import { motion, Variants } from 'framer-motion';
import { Target, Eye, Rocket, Shield, Cpu, TrendingUp } from 'lucide-react';

const missions = [
  { icon: Cpu, text: 'Make high-quality tech accessible to growing businesses' },
  { icon: Shield, text: 'Replace manual operations with smart systems' },
  { icon: Rocket, text: 'Help startups launch faster with lower risk' },
  { icon: TrendingUp, text: 'Build products that actually solve business problems' },
];

const problems = [
  'Expensive development agencies',
  'Slow delivery timelines',
  'Poor quality products',
  'No focus on business outcomes',
];

const solutions = [
  { label: 'Product Thinking', color: 'from-cyan-500 to-blue-500' },
  { label: 'Fast Execution', color: 'from-blue-500 to-purple-500' },
  { label: 'Cost Efficiency', color: 'from-purple-500 to-pink-500' },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
};

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="orb w-72 h-72 bg-purple-600/8 top-0 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="tag mb-4 inline-block">About Group of Blue Technicians</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text-2">Built for</span>{' '}
            <span className="gradient-text">Business Outcomes</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            We&apos;re not just a dev shop — we&apos;re your technical co-founder. We are the <span className="text-white font-semibold">Group of Blue Technicians</span>, combining startup thinking with engineering excellence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Vision */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={0}
            viewport={{ once: true }}
            className="animated-border rounded-2xl p-8 card-hover glow-cyan"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                <Eye className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Our Vision</h3>
            </div>
            <p className="text-slate-300 leading-relaxed text-lg">
              To empower businesses across India with digital products that are not just functional —
              but <span className="text-cyan-400 font-semibold">profitable, scalable, and easy to use</span>.
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true }}
            className="animated-border rounded-2xl p-8 card-hover glow-blue"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Our Mission</h3>
            </div>
            <ul className="space-y-3">
              {missions.map(({ icon: Icon, text }, i) => (
                <motion.li
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  custom={i * 0.15}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <Icon className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                  <span className="text-slate-300 text-sm">{text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Problem / Solution */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-2xl bg-[#0f172a] border border-[#1e293b] p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="tag mb-4 inline-block" style={{ borderColor: 'rgba(239,68,68,0.3)', color: '#f87171', background: 'rgba(239,68,68,0.05)' }}>
                The Problem
              </span>
              <h3 className="text-2xl font-bold text-white mb-6">Most businesses struggle with...</h3>
              <ul className="space-y-3">
                {problems.map((p, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="text-red-400 font-bold text-lg">✗</span>
                    <span className="text-slate-300">{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="tag mb-4 inline-block">The GOBT Fix</span>
              <h3 className="text-2xl font-bold text-white mb-6">We combine three superpowers</h3>
              <div className="space-y-4">
                {solutions.map(({ label, color }, i) => (
                  <motion.div
                    key={i}
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ duration: 0.8, delay: i * 0.2 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between mb-1">
                      <span className="text-white font-semibold">{label}</span>
                      <span className="text-cyan-400 font-bold">👉</span>
                    </div>
                    <div className="h-2 bg-[#1e293b] rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${color}`}
                        initial={{ width: '0%' }}
                        whileInView={{ width: '100%' }}
                        transition={{ duration: 1, delay: 0.3 + i * 0.2 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
