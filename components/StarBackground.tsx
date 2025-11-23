
import React from 'react';

// OPTIMASI EKSTRIM: Gunakan pure CSS untuk bintang (0 DOM nodes, 0 JS)
// Background-image dengan radial-gradient jauh lebih ringan dari ratusan <div>
const StarBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Intense Deep Pink/Purple Nebula Gradients - GPU Optimized */}
      <div className="absolute top-[-10%] left-[-10%] w-[700px] h-[700px] bg-nebula-pink/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-glow transform-gpu will-change-transform" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-nebula-deep/20 rounded-full blur-[130px] mix-blend-screen animate-pulse-glow transform-gpu will-change-transform" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-nebula-pink/10 rounded-full blur-[100px] mix-blend-overlay transform-gpu" />

      {/* Layer 1: Static Stars (Pure CSS - NO DOM NODES!) */}
      <div 
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: `
            radial-gradient(2px 2px at 20% 30%, white, transparent),
            radial-gradient(2px 2px at 60% 70%, white, transparent),
            radial-gradient(1px 1px at 50% 50%, white, transparent),
            radial-gradient(1px 1px at 80% 10%, white, transparent),
            radial-gradient(2px 2px at 90% 60%, white, transparent),
            radial-gradient(1px 1px at 33% 80%, white, transparent),
            radial-gradient(1px 1px at 15% 90%, white, transparent),
            radial-gradient(2px 2px at 40% 20%, white, transparent),
            radial-gradient(1px 1px at 70% 40%, white, transparent),
            radial-gradient(1px 1px at 25% 60%, white, transparent),
            radial-gradient(2px 2px at 85% 85%, white, transparent),
            radial-gradient(1px 1px at 10% 50%, white, transparent),
            radial-gradient(1.5px 1.5px at 45% 15%, #ff99cc, transparent),
            radial-gradient(1.5px 1.5px at 65% 55%, #ff99cc, transparent)
          `,
          backgroundSize: '200px 200px, 300px 300px, 250px 250px, 400px 400px, 350px 350px, 280px 280px, 320px 320px, 380px 380px, 220px 220px, 340px 340px, 290px 290px, 310px 310px, 270px 270px, 360px 360px',
          backgroundPosition: '0 0, 40px 60px, 130px 270px, 70px 100px, 150px 50px, 220px 180px, 90px 220px, 180px 120px, 260px 200px, 110px 160px, 200px 80px, 50px 240px, 170px 30px, 240px 140px'
        }}
      />

      {/* Layer 2: Twinkling Stars */}
      {/* <div 
        className="absolute inset-0 opacity-50 animate-twinkle"
        style={{
          backgroundImage: `
            radial-gradient(1.5px 1.5px at 30% 25%, rgba(255,255,255,0.9), transparent),
            radial-gradient(1.5px 1.5px at 75% 75%, rgba(255,255,255,0.9), transparent),
            radial-gradient(2px 2px at 50% 45%, rgba(255,153,204,0.8), transparent),
            radial-gradient(1px 1px at 15% 65%, rgba(255,255,255,0.7), transparent),
            radial-gradient(1px 1px at 85% 35%, rgba(255,255,255,0.7), transparent)
          `,
          backgroundSize: '350px 350px, 400px 400px, 300px 300px, 330px 330px, 370px 370px',
          backgroundPosition: '0 0, 60px 90px, 140px 200px, 100px 50px, 180px 150px',
          animationDuration: '4s'
        }}
      /> */}

      {/* Layer 3: Shooting Stars (minimal untuk performa) */}
      <div className="absolute top-[20%] left-[10%] h-[2px] w-[100px] bg-gradient-to-r from-transparent via-white to-transparent animate-shoot opacity-0" style={{ animationDelay: '3s' }} />
      <div className="absolute top-[50%] left-[60%] h-[2px] w-[100px] bg-gradient-to-r from-transparent via-white to-transparent animate-shoot opacity-0" style={{ animationDelay: '7s' }} />
      <div className="absolute top-[30%] left-[80%] h-[2px] w-[100px] bg-gradient-to-r from-transparent via-white to-transparent animate-shoot opacity-0" style={{ animationDelay: '12s' }} />
    </div>
  );
};

// OPTIMASI: React.memo mencegah re-render yang tidak perlu
// Komponen ini PURE (no props, no state) - tidak akan pernah re-render
export default React.memo(StarBackground);
