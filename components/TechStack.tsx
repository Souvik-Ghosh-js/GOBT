'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const stack = [
  {
    category: 'AI & Machine Learning',
    icon: '🧠',
    color: 'from-blue-500 to-indigo-600',
    border: 'border-blue-500/20',
    techs: [
      { name: 'PyTorch / TensorFlow', desc: 'Custom Model Training' },
      { name: 'OpenAI / LangChain', desc: 'LLM & Agentic Apps' },
      { name: 'Scikit-Learn', desc: 'Predictive Analytics' },
      { name: 'Hugging Face', desc: 'NLP & Transformers' },
    ],
  },
  {
    category: 'Front-End Excellence',
    icon: '✨',
    color: 'from-cyan-400 to-blue-500',
    border: 'border-cyan-400/20',
    techs: [
      { name: 'Next.js 15', desc: 'Modern Full-Stack SSR' },
      { name: 'React / TypeScript', desc: 'Type-safe Dynamic UIs' },
      { name: 'Tailwind CSS', desc: 'Utility-First Styling' },
      { name: 'Framer Motion', desc: 'High-End Animations' },
    ],
  },
  {
    category: 'Backend & Real-time',
    icon: '⚙️',
    color: 'from-purple-500 to-pink-500',
    border: 'border-purple-500/20',
    techs: [
      { name: 'Node.js / Bun', desc: 'High-Perf Runtimes' },
      { name: 'Go / Rust', desc: 'Performance critical code' },
      { name: 'Socket.io', desc: 'Real-time Communication' },
      { name: 'gRPC / GraphQL', desc: 'Modern API Architecture' },
    ],
  },
  {
    category: 'IOT & Edge Computing',
    icon: '📡',
    color: 'from-emerald-400 to-teal-500',
    border: 'border-emerald-400/20',
    techs: [
      { name: 'MQTT / LoRaWAN', desc: 'Low-Power Protocols' },
      { name: 'ESP32 / Arduino', desc: 'Embedded Microcontrollers' },
      { name: 'Raspberry Pi', desc: 'Edge Data Processing' },
      { name: 'Node-RED', desc: 'Visual Flow Automation' },
    ],
  },
  {
    category: 'Database & Scale',
    icon: '🗄️',
    color: 'from-yellow-500 to-orange-500',
    border: 'border-yellow-500/20',
    techs: [
      { name: 'PostgreSQL / MySQL', desc: 'Relational Reliability' },
      { name: 'MongoDB / Redis', desc: 'NoSQL & Fast Caching' },
      { name: 'Pinecone / Milvus', desc: 'Vector DBs for AI' },
      { name: 'InfluxDB', desc: 'Time-Series Data' },
    ],
  },
  {
    category: 'Cloud & Infrastructure',
    icon: '☁️',
    color: 'from-blue-600 to-cyan-500',
    border: 'border-blue-600/20',
    techs: [
      { name: 'Azure / AWS', desc: 'Enterprise Cloud' },
      { name: 'Docker / K8s', desc: 'Container Orchestration' },
      { name: 'Terraform', desc: 'Infrastructure as Code' },
      { name: 'GitHub Actions', desc: 'Automated CI/CD' },
    ],
  },
];

const terminalLines = [
  { text: '$ gobt init --project smart-factory', color: 'text-cyan-400' },
  { text: '✓ Initializing IoT Edge nodes...', color: 'text-slate-400' },
  { text: '✓ Connecting MQTT Broker to Azure Hub', color: 'text-emerald-400' },
  { text: '$ gobt ai deploy --model factory-nexus-v1', color: 'text-slate-400' },
  { text: '✓ Logic models optimized for low-latency', color: 'text-emerald-400' },
  { text: '$ gobt cloud sync --env production', color: 'text-slate-400' },
  { text: '🚀 Systems live. Monitor via admin dashboard.', color: 'text-yellow-400' },
];

export default function TechStack() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  return (
    <section id="stack" className="section-padding relative overflow-hidden bg-[#030712]">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none grid-bg" />
      <div className="orb w-80 h-80 bg-cyan-600/5 top-0 right-20" />
      <div className="orb w-80 h-80 bg-purple-600/5 bottom-0 left-20" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="tag mb-4 inline-block">Engineering Stack</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text-2">Latest</span>{' '}
            <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            From the hardware edge to the cloud intelligence — we use the cutting edge.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 mb-16">
          {stack.map((s, i) => (
            <motion.div
              key={s.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              viewport={{ once: true }}
              className={`rounded-2xl bg-[#0f172a]/50 backdrop-blur-sm border ${s.border} p-6 card-hover`}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{s.icon}</span>
                <h3 className="text-lg font-bold text-white tracking-tight">{s.category}</h3>
              </div>
              
              <div className="space-y-4">
                {s.techs.map((tech) => (
                  <div key={tech.name} className="flex items-start gap-3 group/item">
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${s.color} mt-1.5 group-hover/item:scale-150 transition-transform`} />
                    <div>
                      <span className="text-slate-200 text-sm font-semibold group-hover/item:text-white transition-colors">
                        {tech.name}
                      </span>
                      <p className="text-slate-500 text-[11px] leading-tight mt-0.5">{tech.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Terminal window for simulated engineering action */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto rounded-3xl bg-[#0a0f1e] border border-cyan-500/20 overflow-hidden shadow-2xl shadow-cyan-500/5"
        >
          <div className="flex items-center justify-between px-6 py-4 bg-[#0f172a]/80 border-b border-[#1e293b]">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">System Initialization Manager</span>
            <div className="w-8" />
          </div>

          <div className="p-8 font-code text-sm space-y-3 min-h-[320px]">
            {terminalLines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.5 + i * 0.2 }}
                viewport={{ once: true }}
                className={`${line.color} leading-relaxed flex gap-2`}
              >
                <span className="opacity-30">
                  [{mounted ? new Date().toLocaleTimeString('en-GB') : '--:--:--'}]
                </span>
                {line.text}
              </motion.div>
            ))}
            <motion.div
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="w-2 h-4 bg-cyan-400 mt-2"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
