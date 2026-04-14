'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const WA_LINK =
  'https://wa.me/918972297093?text=Hi%20GOBT%2C%20I%20am%20interested%20in%20your%20services';

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-2xl text-white font-semibold text-sm shadow-2xl"
      style={{
        background: 'linear-gradient(135deg, #25d366, #128c7e)',
        boxShadow: '0 8px 32px rgba(37,211,102,0.35)',
      }}
    >
      {/* Pulse ring */}
      <span className="relative flex h-4 w-4">
        <span
          className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-40"
          style={{ background: '#25d366' }}
        />
        <MessageCircle className="relative w-4 h-4 text-white" />
      </span>
      <span>Chat on WhatsApp</span>
    </motion.a>
  );
}
