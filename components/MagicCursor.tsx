
import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const MagicCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  // 1. Raw mouse position for INSTANT tracking
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  
  // 2. Spring animation for the trailing star glow
  const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener('mousemove', moveCursor);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, [mouseX, mouseY, isVisible]);

  // 4-Pointed Star Path (Sparkle shape)
  const starPath = "M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z";

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden hidden md:block">
      {/* 
         Layer 1: The Instant Star 
         Sharp, bright white, instant tracking. 
      */}
      <motion.div
        className="absolute z-20 text-white drop-shadow-[0_0_8px_rgba(255,255,255,1)]"
        style={{
          left: mouseX,
          top: mouseY,
          x: "-50%",
          y: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
           <path d={starPath} />
        </svg>
      </motion.div>
      
      {/* 
         Layer 2: The Magic Glow Star
         Pink, larger, follows with delay, and rotates slowly for magical effect.
      */}
      <motion.div
        className="absolute z-10 text-nebula-pink/50 mix-blend-screen blur-[2px]"
        style={{
          left: glowX,
          top: glowY,
          x: "-50%",
          y: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
           <path d={starPath} />
        </svg>
      </motion.div>
    </div>
  );
};

export default MagicCursor;
