import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import { Navbar } from './Navbar';
import { EmergencyNumbersBar } from './EmergencyNumbersBar';
import { OfflineBanner } from '../ui/OfflineBanner';
import { MobileBottomNav } from './MobileBottomNav';
import { ScrollProgressBar } from './ScrollProgressBar';
import { FloatingSOS } from './FloatingSOS';
import { Footer } from './Footer';
import { useReducedMotionPref } from '../../lib/motion';

const SAFETY_FAST_ROUTES = new Set(['/map', '/sos', '/offline']);

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotionPref();
  const isSafetyFast = SAFETY_FAST_ROUTES.has(pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (reducedMotion || isSafetyFast) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion, isSafetyFast]);

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background">
      <ScrollProgressBar />
      <Navbar />
      <EmergencyNumbersBar />
      <OfflineBanner />

      <motion.div
        key={pathname}
        initial={reducedMotion || isSafetyFast ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: isSafetyFast || reducedMotion ? 0.08 : 0.22, ease: 'easeOut' }}
        className="flex-1 flex flex-col"
      >
        {children}
      </motion.div>

      <Footer />
      <FloatingSOS />
      <MobileBottomNav />
    </div>
  );
}
