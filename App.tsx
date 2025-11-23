
import React, { useState, lazy, Suspense, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import StarBackground from './components/StarBackground';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Footer from './components/Footer';
import MagicCursor from './components/MagicCursor';
import { Project } from './types';

// OPTIMASI: Lazy load komponen modal yang berat (berisi PDF/gambar besar)
// Komponen ini tidak dimuat sampai user benar-benar membukanya
// Mengurangi Initial Bundle Size secara signifikan
const ProjectDetail = lazy(() => import('./components/ProjectDetail'));
const CVPreview = lazy(() => import('./components/CVPreview'));

// Loading indicator saat lazy component sedang dimuat
const ModalLoader = () => (
  <div className="fixed inset-0 z-[60] flex items-center justify-center bg-space-950/80 backdrop-blur-sm">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-nebula-pink border-t-transparent rounded-full animate-spin"></div>
      <p className="text-white/70 font-mono text-sm tracking-wider">LOADING PROTOCOL...</p>
    </div>
  </div>
);

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showCV, setShowCV] = useState(false);

  // Stable handlers mencegah re-render komponen anak yang sudah di-memo
  const handleOpenCV = useCallback(() => setShowCV(true), []);
  const handleCloseCV = useCallback(() => setShowCV(false), []);
  const handleProjectClick = useCallback((project: Project) => setSelectedProject(project), []);
  const handleCloseProject = useCallback(() => setSelectedProject(null), []);

  // Determines if any modal is open to hide main content interactions
  const isModalOpen = selectedProject !== null || showCV;

  return (
    <main className="min-h-screen bg-space-950 text-white relative selection:bg-nebula-pink selection:text-white md:cursor-none cursor-auto">
      <MagicCursor />
      <StarBackground />
      
      <AnimatePresence mode="wait">
        {selectedProject && (
          <Suspense fallback={<ModalLoader />}>
            <ProjectDetail 
              key="project-detail"
              project={selectedProject} 
              onBack={handleCloseProject} 
            />
          </Suspense>
        )}
        {showCV && (
          <Suspense fallback={<ModalLoader />}>
            <CVPreview 
              key="cv-preview"
              onBack={handleCloseCV}
            />
          </Suspense>
        )}
      </AnimatePresence>

      {/* 
        OPTIMASI RENDERING: 
        - 'invisible' mencegah browser me-render elemen (paint) saat tertutup modal
        - 'blur-sm' memberikan efek depth of field
        - 'scale-95' memberikan efek zoom out halus
        Ini membebaskan GPU untuk fokus render animasi modal = FPS lebih tinggi
      */}
      <div className={`relative z-10 transition-all duration-500 ${isModalOpen ? 'opacity-0 pointer-events-none invisible scale-95 blur-sm' : 'opacity-100 visible scale-100 blur-0'}`}>
        <Hero onOpenCV={handleOpenCV} />
        <About />
        <Projects onProjectClick={handleProjectClick} />
        <Timeline />
        <Footer />
      </div>
      
      {/* Vercel Analytics */}
      <Analytics />
    </main>
  );
};

export default App;
