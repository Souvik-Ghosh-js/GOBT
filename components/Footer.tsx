'use client';

import { motion } from 'framer-motion';
import { Terminal, Globe, Share2, Code, Mail } from 'lucide-react';
import Logo from './Logo';

const footerLinks = {
  Company: [
    { label: 'About', href: '#about' },
    { label: 'How We Work', href: '#work' },
    { label: 'Why Us', href: '#why' },
    { label: "Founder's Note", href: '#founder' },
  ],
  Services: [
    { label: 'MVP Development', href: '#engagement' },
    { label: 'Full Product', href: '#engagement' },
    { label: 'Ongoing Support', href: '#engagement' },
    { label: 'Tech Consulting', href: '#contact' },
  ],
  Portfolio: [
    { label: 'PizzaHap', href: '#projects' },
    { label: 'Gharkamali', href: '#projects' },
    { label: 'Mohini Printers', href: '#projects' },
    { label: 'GFTD.in', href: '#projects' },
  ],
  Reach: [
    { label: 'Contact Us', href: '#contact' },
    { label: 'WhatsApp', href: 'https://wa.me/918972297093' },
    { label: 'Email Us', href: 'mailto:hello@gobt.in' },
    { label: 'FAQ', href: '#faq' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-[#030712] border-t border-[#1e293b] pt-16 pb-8 overflow-hidden">
      <div className="orb w-80 h-80 bg-cyan-600/4 bottom-0 left-0" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Top */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="col-span-2 md:col-span-1"
          >
            <a href="#" className="flex items-center gap-2 mb-4">
              <Logo />
            </a>
            <p className="text-slate-500 text-sm leading-relaxed mb-5 border-l-2 border-yellow-500/30 pl-4">
              Group of Blue Technicians. Practical, powerful, and affordable digital products for businesses that deserve better.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Globe, href: '#' },
                { icon: Share2, href: '#' },
                { icon: Code, href: '#' },
                { icon: Mail, href: 'mailto:hello@gobt.in' },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-8 h-8 rounded-lg bg-[#0f172a] border border-[#1e293b] flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links], gi) => (
            <motion.div
              key={group}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              viewport={{ once: true }}
            >
              <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase text-[10px] opacity-60">{group}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-slate-500 hover:text-cyan-400 text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#1e293b] to-transparent mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-sm">
            © {new Date().getFullYear()} GOBT. All rights reserved. Built with ❤️ in India.
          </p>
          <div className="flex items-center gap-6">
             <p className="text-slate-600 text-xs font-code">
               <span className="text-cyan-400">const</span> shipped ={' '}
               <span className="text-emerald-400">true</span>;
             </p>
             <p className="text-slate-600 text-xs font-code">
               <span className="text-yellow-400">await</span> GOBT.<span className="text-cyan-400">deploy</span>();
             </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
