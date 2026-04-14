'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Code2, Zap, TrendingUp, Cpu } from 'lucide-react';

const TYPING_STRINGS = [
  'Web Applications',
  'IOT Systems',
  'AI Solutions',
  'SaaS Products',
  'Smart Hardware',
  'MVP Solutions',
];

function useTypingEffect(strings: string[], speed = 80, pause = 1800) {
  const [displayText, setDisplayText] = useState('');
  const [stringIndex, setStringIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[stringIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIndex <= current.length) {
      timeout = setTimeout(() => {
        setDisplayText(current.slice(0, charIndex));
        setCharIndex((c) => c + 1);
      }, speed);
    } else if (!deleting && charIndex > current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIndex >= 0) {
      timeout = setTimeout(() => {
        setDisplayText(current.slice(0, charIndex));
        setCharIndex((c) => c - 1);
      }, speed / 2);
    } else {
      setDeleting(false);
      setStringIndex((s) => (s + 1) % strings.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, stringIndex, strings, speed, pause]);

  return displayText;
}

const stats = [
  { icon: Cpu, value: 'IOT', label: 'Edge Ready' },
  { icon: Zap, value: 'Weeks', label: 'MVP Delivery' },
  { icon: TrendingUp, value: '100%', label: 'Profit Focused' },
];

export default function Hero() {
  const typedText = useTypingEffect(TYPING_STRINGS);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Parallax scroll effects
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -200]);

  // Cursor tracking for parallax
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];
    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        p.x += p.vx + (mousePos.x * 0.01); // React to mouse
        p.y += p.vy + (mousePos.y * 0.01); // React to mouse
        
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${p.opacity})`;
        ctx.fill();
      });

      // Connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${0.08 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [mousePos]);

  return (
    <section ref={containerRef} className="relative min-h-[110vh] flex items-center justify-center overflow-hidden grid-bg">
      {/* Parallax Orbs */}
      <motion.div style={{ y: y1, x: mousePos.x * 0.5 }} className="orb w-[500px] h-[500px] bg-cyan-500/10 top-20 -left-32" />
      <motion.div style={{ y: y2, x: mousePos.y * 0.3 }} className="orb w-[400px] h-[400px] bg-yellow-500/5 bottom-20 -right-20" />
      
      {/* Background canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-60" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 text-center">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 10 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <span className="tag px-6 py-2 border-yellow-500/30 text-yellow-500 bg-yellow-500/5 shadow-[0_0_15px_rgba(234,179,8,0.1)]">
            India&apos;s Advanced Engineering Partner
          </span>
        </motion.div>

        {/* Parallax Headline */}
        <motion.div
           style={{ x: mousePos.x * 0.2, y: mousePos.y * 0.2 }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-6xl md:text-8xl font-black tracking-tight mb-6 leading-[0.9]"
          >
            <span className="gradient-text-2">WE BRAIN</span>
            <br />
            <span className="gradient-text">{typedText}</span>
            <span className="cursor-blink text-cyan-400">|</span>
          </motion.h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Group of Blue Technicians merges <span className="text-white font-bold">IOT</span>, 
          <span className="text-cyan-400 font-bold"> AI</span>, and 
          <span className="text-yellow-500 font-bold"> Robotics</span> to build the future of Indian industry.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20"
        >
          <a
            href="https://wa.me/918972297093?text=Hi%20GOBT%2C%20I%20want%20to%20start%20a%20project"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-yellow-500 to-amber-700 text-white font-black rounded-2xl hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_30px_rgba(234,179,8,0.3)]"
          >
            Start Your Project
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </a>
          <a
            href="#projects"
            className="group flex items-center gap-3 px-10 py-5 text-slate-300 border-2 border-[#1e293b] rounded-2xl hover:border-cyan-400/40 hover:text-cyan-400 transition-all duration-300"
          >
            Explore Innovations
          </a>
        </motion.div>

        {/* Interactive Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              whileHover={{ scale: 1.1, rotateY: 10 }}
              className="flex flex-col items-center p-6 rounded-3xl bg-[#0f172a]/40 border border-[#1e293b] backdrop-blur-md group hover:border-yellow-500/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-yellow-500/10 flex items-center justify-center mb-3 group-hover:bg-yellow-500/20 transition-colors">
                 <Icon className="w-6 h-6 text-yellow-500" />
              </div>
              <span className="text-2xl font-black text-white">{value}</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500">{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative lines */}
      <div className="absolute bottom-0 left-0 w-full h-[200px] bg-gradient-to-t from-[#030712] to-transparent pointer-events-none" />
    </section>
  );
}
