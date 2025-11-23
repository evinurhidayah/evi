
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, FileText } from 'lucide-react';

// Bypass TS type mismatch for motion components
const MotionDiv = motion.div as any;
const MotionP = motion.p as any;
const MotionButton = motion.button as any;

interface HeroProps {
  onOpenCV: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenCV }) => {
  return (
    <section className="relative z-10 h-screen flex flex-col items-center justify-center text-center px-4">
      <MotionDiv
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative transform-gpu"
      >
        {/* Glowing background behind text - Pinker */}
        <div className="absolute inset-0 bg-nebula-pink/30 blur-3xl rounded-full animate-pulse-glow will-change-opacity" />
        
        <h1 className="relative text-6xl md:text-8xl font-bold font-sans tracking-tight mb-4 text-white drop-shadow-[0_0_25px_rgba(255,0,204,0.6)]">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-nebula-pink via-nebula-deep to-nebula-cyan bg-[length:200%_auto] animate-magic-flow pb-2 block">
            Evi Nur Hidayah
          </span>
        </h1>
        
        <h2 className="relative text-2xl md:text-4xl font-mono text-pink-200 font-light tracking-widest uppercase">
          System Analyst
        </h2>
      </MotionDiv>

      <MotionP
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mt-8 text-pink-100/70 max-w-md text-lg mb-10"
      >
        Translating complex requirements into elegant system architectures in the depths of the digital universe.
      </MotionP>

      <MotionButton
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        onClick={onOpenCV}
        className="group relative px-8 py-3 bg-space-900/50 border border-nebula-pink/30 rounded-full overflow-hidden shadow-[0_0_20px_rgba(255,0,204,0.2)] hover:shadow-[0_0_30px_rgba(255,0,204,0.5)] hover:border-nebula-pink transition-all duration-300 cursor-pointer"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-nebula-pink/20 to-nebula-deep/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span className="relative z-10 flex items-center gap-2 font-mono text-sm tracking-widest text-white uppercase">
          <FileText className="w-4 h-4 text-nebula-cyan" />
          Initialize Protocol: CV
        </span>
      </MotionButton>

      <MotionDiv
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <ArrowDown className="w-8 h-8 text-pink-200/50 hover:text-pink-200 transition-colors" />
      </MotionDiv>
    </section>
  );
};

// OPTIMASI: Mencegah re-render saat komponen lain berubah
export default React.memo(Hero);
