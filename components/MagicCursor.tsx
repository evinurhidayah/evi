
import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const DESKTOP_CURSOR_QUERY = '(pointer: fine) and (min-width: 768px)';
const STAR_PATH = "M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z";

// OPTIMASI: Spring config sebagai konstanta agar tidak di-recreate
const SPRING_CONFIG = { damping: 20, stiffness: 300, mass: 0.5 };

const MagicCursor: React.FC = () => {
  // Raw mouse position untuk tracking instan
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  
  // Spring animation untuk trailing glow
  const glowX = useSpring(mouseX, SPRING_CONFIG);
  const glowY = useSpring(mouseY, SPRING_CONFIG);

  useEffect(() => {
    // Guard: Hanya di desktop
    if (typeof window === 'undefined' || !window.matchMedia) return;
    if (!window.matchMedia(DESKTOP_CURSOR_QUERY).matches) return;

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    // OPTIMASI: passive listener = tidak blocking scroll/interactions
    window.addEventListener('mousemove', moveCursor, { passive: true });
    
    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []); // FIXED: Empty deps - useMotionValue is stable

  // Guard: Jangan render di mobile/tablet
  if (typeof window !== 'undefined' && window.matchMedia && !window.matchMedia(DESKTOP_CURSOR_QUERY).matches) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden hidden md:block">
      {/* Layer 1: Instant Star - Sharp tracking */}
      <motion.div
        className="absolute z-20 text-white drop-shadow-[0_0_8px_rgba(255,255,255,1)]"
        style={{
          left: mouseX,
          top: mouseY,
          x: "-50%",
          y: "-50%",
          willChange: 'transform'
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
           <path d={STAR_PATH} />
        </svg>
      </motion.div>
      
      {/* Layer 2: Glow Star - Delayed tracking dengan rotasi */}
      <motion.div
        className="absolute z-10 text-nebula-pink/50 mix-blend-screen blur-[2px]"
        style={{
          left: glowX,
          top: glowY,
          x: "-50%",
          y: "-50%",
          willChange: 'transform'
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
           <path d={STAR_PATH} />
        </svg>
      </motion.div>
    </div>
  );
};

// OPTIMASI: React.memo - cursor tidak perlu re-render
export default React.memo(MagicCursor);
