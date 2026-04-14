'use client';

import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';

const WA_LINK = 'https://wa.me/918972297093?text=Hi%20GOBT%2C%20I%20want%20to%20discuss%20a%20project';

export default function CTA() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-[#030712]">
      {/* Background orbs */}
      <div className="orb w-96 h-96 bg-cyan-500/10 top-0 left-1/4" />
      <div className="orb w-80 h-80 bg-blue-600/10 bottom-0 right-1/4" />
      <div className="orb w-64 h-64 bg-purple-600/8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-gradient-to-br from-[#0f172a] to-[#1e293b] border border-cyan-500/20 p-10 md:p-16 text-center relative overflow-hidden"
          style={{ boxShadow: '0 0 100px rgba(6,182,212,0.08), 0 0 200px rgba(59,130,246,0.05)' }}
        >
          {/* Inner glow lines */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <span className="tag mb-6 inline-block">Ready to Build?</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-5 leading-tight"
          >
            <span className="gradient-text-2">Stop wasting time on</span>
            <br />
            <span className="gradient-text">slow, expensive dev</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Build your product with a team that understands business — not just code.
            Let&apos;s talk about your idea, your problem, and how we can solve it together.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl text-lg hover:opacity-90 transition-all duration-200 shadow-xl shadow-cyan-500/30"
            >
              <MessageCircle className="w-5 h-5" />
              Let&apos;s Talk on WhatsApp
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="mailto:hello@gobt.in"
              className="flex items-center gap-2 px-8 py-4 text-slate-300 border border-[#334155] rounded-xl text-lg hover:border-cyan-400/40 hover:text-cyan-400 transition-all duration-200"
            >
              Get a Quote →
            </a>
          </motion.div>

          {/* Sub-text */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-8 text-slate-600 text-sm"
          >
            Free 30-min discovery call · No commitment · Response within 24h
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
