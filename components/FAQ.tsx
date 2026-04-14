'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'How much does a project cost?',
    a: "It depends on scope, complexity, and timeline — but we always keep pricing startup-friendly. We're transparent: no hidden costs, no bloated agency fees. Book a free call and we'll give you a rough estimate within 24 hours.",
  },
  {
    q: 'Do you work with small businesses and early-stage startups?',
    a: "Absolutely — that's our core focus. We love working with founders and small businesses who are trying to solve real problems. Whether you have a full spec or just an idea, we help shape and build it.",
  },
  {
    q: 'How fast can you deliver?',
    a: 'MVPs can be delivered in 4–8 weeks depending on scope. Full products typically take 2–4 months. We use agile sprints so you see working progress every single week — not a big reveal at the end.',
  },
  {
    q: 'What tech stack do you use?',
    a: 'We primarily build with React.js / Next.js on the frontend, Node.js + Express on the backend, and MongoDB or SQL Server for databases. We deploy on Azure with Docker for scalability. We choose the right tool for your use case — not the trendy one.',
  },
  {
    q: 'Will you disappear after the project is done?',
    a: "Never. We offer ongoing support and continuous improvement plans. Most of our clients work with us long-term because we're invested in their growth, not just the initial delivery.",
  },
  {
    q: 'I have an idea but no technical spec. Can you still help?',
    a: "Yes! In fact, most of our best projects started with just an idea. We run discovery sessions to understand your business, users, and goals — then translate that into a technical plan before we write a single line of code.",
  },
  {
    q: 'Do you sign NDAs?',
    a: 'Yes, absolutely. We treat client information with full confidentiality. NDAs can be signed before any discovery conversation.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding relative overflow-hidden">
      <div className="orb w-72 h-72 bg-cyan-600/5 top-0 right-0" />

      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="tag mb-4 inline-block">Got Questions?</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text-2">Frequently</span>{' '}
            <span className="gradient-text">Asked</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            Everything you need to know before working with us.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              viewport={{ once: true }}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                open === i
                  ? 'border-cyan-500/30 bg-[#0f172a] shadow-lg shadow-cyan-500/5'
                  : 'border-[#1e293b] bg-[#0f172a]/60 hover:border-[#334155]'
              }`}
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left gap-4"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className={`font-semibold transition-colors ${open === i ? 'text-cyan-400' : 'text-white'}`}>
                  {faq.q}
                </span>
                <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center border transition-all ${
                  open === i ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400' : 'border-[#334155] text-slate-400'
                }`}>
                  {open === i ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </span>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-slate-400 text-sm leading-relaxed border-t border-[#1e293b] pt-4">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
