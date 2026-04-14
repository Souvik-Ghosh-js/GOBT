'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const results = [
  { emoji: '🚀', label: 'Faster go-to-market' },
  { emoji: '💰', label: 'Reduced operational costs' },
  { emoji: '📱', label: 'Better user experience' },
  { emoji: '📈', label: 'Scalable systems' },
];

export default function Founder() {
  return (
    <section id="founder" className="section-padding relative overflow-hidden">
      <div className="orb w-96 h-96 bg-blue-600/8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Founder note */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="tag mb-6 inline-block">Founder&apos;s Note</span>

            <div className="relative">
              <Quote className="w-10 h-10 text-cyan-400/20 absolute -top-2 -left-2" />
              <blockquote className="pl-4">
                <p className="text-2xl md:text-3xl font-bold text-white leading-snug mb-6">
                  Technology should not be a{' '}
                  <span className="gradient-text">luxury</span>.
                </p>

                <div className="space-y-4 text-slate-300 leading-relaxed">
                  <p>
                    We&apos;ve seen businesses struggle with overpriced solutions,
                    unnecessary complexity, and painfully slow execution. Agencies that
                    charge ₹10L for a website that should cost ₹1L. Developers who
                    disappear after delivery. Products that nobody actually wants to use.
                  </p>
                  <p>
                    That&apos;s exactly why we started{' '}
                    <span className="text-cyan-400 font-semibold">GOBT</span> — to build
                    practical, powerful, and affordable digital products for businesses
                    that deserve better.
                  </p>
                  <p>
                    We don&apos;t just write code.{' '}
                    <span className="text-white font-semibold">
                      We build systems that help businesses grow.
                    </span>
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
                    S
                  </div>
                  <div>
                    <div className="text-white font-bold">Suprime Mandal</div>
                    <div className="text-slate-500 text-sm">Founder, GOBT</div>
                  </div>
                </div>
              </blockquote>
            </div>
          </motion.div>

          {/* Results you can expect */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              Results You Can{' '}
              <span className="gradient-text">Expect</span>
            </h3>

            {results.map((r, i) => (
              <motion.div
                key={r.label}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-5 p-5 rounded-2xl bg-[#0f172a] border border-[#1e293b] hover:border-cyan-500/30 transition-all duration-300 group card-hover"
              >
                <span className="text-3xl">{r.emoji}</span>
                <span className="text-white font-semibold group-hover:text-cyan-400 transition-colors">
                  {r.label}
                </span>
                <div className="ml-auto w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}

            {/* Decorative code snippet */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="mt-4 rounded-xl bg-[#0a0f1e] border border-[#1e293b] p-4 font-code text-xs"
            >
              <span className="text-slate-500">// GOBT Promise</span>
              <br />
              <span className="text-purple-400">const</span>{' '}
              <span className="text-cyan-400">result</span>{' '}
              <span className="text-white">=</span>{' '}
              <span className="text-emerald-400">await</span>{' '}
              <span className="text-yellow-400">gobt</span>
              <span className="text-white">.build({'{'}</span>
              <br />
              <span className="text-white">{'  '}</span>
              <span className="text-blue-400">quality</span>
              <span className="text-white">: </span>
              <span className="text-emerald-400">&quot;premium&quot;</span>
              <span className="text-white">,</span>
              <br />
              <span className="text-white">{'  '}</span>
              <span className="text-blue-400">speed</span>
              <span className="text-white">: </span>
              <span className="text-emerald-400">&quot;startup&quot;</span>
              <span className="text-white">,</span>
              <br />
              <span className="text-white">{'  '}</span>
              <span className="text-blue-400">cost</span>
              <span className="text-white">: </span>
              <span className="text-emerald-400">&quot;fair&quot;</span>
              <br />
              <span className="text-white">{'}'});</span>
              <br />
              <span className="text-slate-500">// → Your business grows 🚀</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
