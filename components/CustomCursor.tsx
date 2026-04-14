'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 250 };
  const sx = useSpring(cursorX, springConfig);
  const sy = useSpring(cursorY, springConfig);
  
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [cursorX, cursorY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
      {/* Outer ring */}
      <motion.div
        style={{
          translateX: sx,
          translateY: sy,
          left: -16,
          top: -16,
        }}
        animate={{
          scale: isClicking ? 0.8 : isHovering ? 1.5 : 1,
          borderColor: isHovering ? 'rgba(6, 182, 212, 0.5)' : 'rgba(6, 182, 212, 0.2)',
        }}
        className="absolute w-8 h-8 rounded-full border border-cyan-500/30 transition-colors duration-200"
      />
      
      {/* Inner dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          left: -2,
          top: -2,
        }}
        animate={{
          scale: isClicking ? 3 : isHovering ? 0.5 : 1,
          backgroundColor: isHovering ? '#06b6d4' : '#06b6d4',
        }}
        className="absolute w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]"
      />

      {/* Trailing gear effect (subtle) */}
      {isHovering && (
        <motion.div
          style={{
            x: sx,
            y: sy,
            left: -12,
            top: -12,
          }}
          initial={{ rotate: 0, opacity: 0 }}
          animate={{ rotate: 360, opacity: 0.1 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="absolute w-6 h-6 border-2 border-dashed border-cyan-400 rounded-full"
        />
      )}
    </div>
  );
}
