import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Scene3D from '@/components/Scene3D';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ScrollSection from '@/components/ScrollSection';
import TechnologySection from '@/components/TechnologySection';
import ExperienceSection from '@/components/ExperienceSection';
import FooterSection from '@/components/FooterSection';

const Index = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoaded(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(scrollTop / docHeight, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen noise">
      {/* Loading overlay */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isLoaded ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed inset-0 z-[100] bg-background flex items-center justify-center ${isLoaded ? 'pointer-events-none' : ''}`}
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-3xl font-bold text-gradient"
        >
          AURA
        </motion.div>
      </motion.div>

      {/* 3D Background - only visible in hero */}
      <div className="fixed inset-0 z-0">
        <Scene3D scrollProgress={Math.min(scrollProgress * 2, 1)} />
      </div>

      {/* Navigation */}
      <Navigation />

      {/* Main content */}
      <main className="relative z-10">
        <HeroSection />
        <ScrollSection />
        <TechnologySection />
        <ExperienceSection />
        <FooterSection />
      </main>

      {/* Cursor glow effect */}
      <CursorGlow />
    </div>
  );
};

const CursorGlow = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      className="fixed w-96 h-96 rounded-full pointer-events-none z-[5] opacity-30"
      animate={{
        x: position.x - 192,
        y: position.y - 192,
      }}
      transition={{ type: 'spring', damping: 30, stiffness: 200 }}
      style={{
        background: 'radial-gradient(circle, hsl(185 100% 50% / 0.15) 0%, transparent 70%)',
      }}
    />
  );
};

export default Index;
