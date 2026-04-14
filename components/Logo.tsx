'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Logo() {
  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      <div className="relative w-10 h-10 overflow-hidden rounded-lg border border-yellow-500/20 shadow-[0_0_15px_rgba(234,179,8,0.1)]">
        <Image
          src="/logo.png"
          alt="GOBT Logo"
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          priority
        />
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-black tracking-widest text-white leading-none">GOBT</span>
        <span className="text-[10px] uppercase tracking-[0.2em] bg-gradient-to-r from-yellow-400 to-amber-600 bg-clip-text text-transparent font-bold">
          Group of Blue Technicians
        </span>
      </div>
    </div>
  );
}
