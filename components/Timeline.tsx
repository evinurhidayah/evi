import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { Search, FileText, PenTool } from 'lucide-react';
import { ProcessStep } from '../types';

const steps: ProcessStep[] = [
  {
    id: 1,
    title: "Discovery",
    description: "Understanding the universe of the problem. Gathering requirements from stakeholders, identifying constraints, and defining the scope of the mission.",
    icon: "search"
  },
  {
    id: 2,
    title: "Analysis",
    description: "Processing the data. Creating detailed use cases, data flow diagrams, and entity-relationship models to map out the system logic.",
    icon: "file"
  },
  {
    id: 3,
    title: "Design",
    description: "Architecting the solution. Delivering technical specifications, API contracts, and wireframes to guide the engineering crew.",
    icon: "design"
  }
];

const MotionH3 = motion.h3 as any;
const MotionDiv = motion.div as any;

const Timeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  
  // OPTIMASI: Scroll progress logic dengan smooth spring
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // OPTIMASI: useSpring dengan reduced damping untuk performa lebih baik
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const progressScale = prefersReducedMotion ? 1 : scaleY;

  const headerMotionProps = prefersReducedMotion
    ? { viewport: { once: true } }
    : {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: { once: true },
        transition: { duration: 0.6 }
      };

  const getStepMotionProps = (index: number) =>
    prefersReducedMotion
      ? { viewport: { once: true } }
      : {
          initial: { opacity: 0, y: 50 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-100px" },
          transition: { duration: 0.7, delay: index * 0.2 }
        };

  return (
    <section ref={containerRef} className="relative z-10 py-24 px-4 max-w-5xl mx-auto overflow-hidden">
      <MotionH3
        {...headerMotionProps}
        className="text-4xl font-bold text-center mb-20 text-white font-sans drop-shadow-[0_0_10px_rgba(255,0,204,0.5)]"
      >
        My Process
      </MotionH3>

      <div className="relative">
        {/* Vertical Line Container - Centered on Desktop */}
        {/* Fixed: Added top-12/bottom-12 to constrain line within icons and mask-image for fade effect */}
        <div 
          className="absolute left-[50%] top-12 bottom-12 w-1.5 -translate-x-1/2 hidden md:block"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)'
          }}
        >
          {/* Background Track */}
          <div className="absolute inset-0 bg-white/5 rounded-full" />

          {/* Scroll Progress Fill Line - Magical Gradient */}
          <MotionDiv
            style={{ scaleY: progressScale, originY: 0, willChange: 'transform' }}
            className="absolute inset-0 w-full bg-gradient-to-b from-nebula-pink via-nebula-deep to-nebula-cyan rounded-full shadow-[0_0_20px_rgba(183,0,255,0.8)]"
          />

          {/* Continuous Flowing Energy Pulse */}
          {!prefersReducedMotion && (
            <MotionDiv
              animate={{ top: ["-10%", "110%"], opacity: [0, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-0 w-full h-[150px] bg-gradient-to-b from-transparent via-white to-transparent blur-sm"
            />
          )}
        </div>
        
        <div className="flex flex-col gap-24 relative">
          {steps.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
              <MotionDiv 
                key={step.id}
                  {...getStepMotionProps(index)}
                className={`flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Content Card */}
                <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'} text-center relative group`}>
                   {/* Glass Card for Content */}
                   <div className={`bg-space-900/40 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:border-nebula-pink/50 transition-all duration-500 shadow-lg group-hover:shadow-[0_0_30px_rgba(183,0,255,0.2)] relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-gradient-to-r from-nebula-pink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <h4 className="text-2xl font-bold text-white mb-3 relative z-10">{step.title}</h4>
                      <p className="text-blue-100/70 leading-relaxed relative z-10">{step.description}</p>
                   </div>
                </div>

                {/* Center Icon Node */}
                <div className="relative z-10 flex-shrink-0 w-20 h-20 rounded-full bg-space-950 border-2 border-nebula-purple flex items-center justify-center shadow-[0_0_30px_rgba(189,0,255,0.5)] group">
                  {/* Pulse effect behind icon */}
                  <div className="absolute inset-0 rounded-full bg-nebula-pink/20 animate-pulse-glow blur-md -z-10" />
                  
                  {step.icon === 'search' && <Search className="w-8 h-8 text-nebula-light group-hover:text-white transition-colors" />}
                  {step.icon === 'file' && <FileText className="w-8 h-8 text-nebula-light group-hover:text-white transition-colors" />}
                  {step.icon === 'design' && <PenTool className="w-8 h-8 text-nebula-light group-hover:text-white transition-colors" />}
                </div>

                {/* Spacer for alignment */}
                <div className="flex-1 hidden md:block" />
              </MotionDiv>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// OPTIMASI: Mencegah re-render yang tidak perlu
export default React.memo(Timeline);