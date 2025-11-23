
import React, { useMemo } from 'react';

const StarBackground: React.FC = () => {
  // Generate static stars
  const stars = useMemo(() => {
    return Array.from({ length: 100 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}px`,
      animationDelay: `${Math.random() * 5}s`,
      opacity: Math.random() * 0.7 + 0.3,
      color: Math.random() > 0.8 ? '#ff99cc' : '#ffffff' // Occasional pink stars
    }));
  }, []);

  // Generate shooting stars
  const shootingStars = useMemo(() => {
    return Array.from({ length: 4 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 60}%`, // Start mostly in top half
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10 + 2}s`,
      duration: `${Math.random() * 2 + 3}s`,
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Intense Deep Pink/Purple Nebula Gradients - GPU Optimized */}
      <div className="absolute top-[-10%] left-[-10%] w-[700px] h-[700px] bg-nebula-pink/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-glow transform-gpu will-change-transform" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-nebula-deep/20 rounded-full blur-[130px] mix-blend-screen animate-pulse-glow transform-gpu will-change-transform" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-nebula-pink/10 rounded-full blur-[100px] mix-blend-overlay transform-gpu" />

      {/* Regular Stars */}
      {stars.map((star) => (
        <div
          key={`star-${star.id}`}
          className="absolute rounded-full animate-twinkle will-change-opacity"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            backgroundColor: star.color,
            animationDelay: star.animationDelay,
            opacity: star.opacity,
            boxShadow: `0 0 ${star.size} ${star.color}`,
            transform: 'translateZ(0)' // Force GPU layer
          }}
        />
      ))}

      {/* Shooting Stars */}
      {shootingStars.map((star) => (
        <div
          key={`shoot-${star.id}`}
          className="absolute h-[2px] bg-gradient-to-r from-transparent via-white to-transparent animate-shoot"
          style={{
            top: star.top,
            left: star.left,
            width: '100px',
            animationDelay: star.delay,
            animationDuration: star.duration,
            opacity: 0, // Starts invisible
          }}
        />
      ))}
    </div>
  );
};

export default StarBackground;
