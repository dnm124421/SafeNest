import React, { useEffect, useRef } from 'react';
import { useReducedMotionPref } from '../../lib/motion';

interface WeatherParticleCanvasProps {
  variant?: 'heat' | 'rain' | 'air';
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

/**
 * Lightweight 2D Canvas for subtle rain, heat shimmer, and dust/air particles.
 * Pauses automatically when scrolled out of view.
 */
export function WeatherParticleCanvas({ variant = 'heat', className = '' }: WeatherParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let visible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();

    const count = window.innerWidth < 768 ? 18 : 34;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * (canvas.width || 400),
      y: Math.random() * (canvas.height || 300),
      vx: variant === 'rain' ? -0.8 : (Math.random() - 0.5) * 0.45,
      vy: variant === 'rain' ? 3.2 + Math.random() * 2 : variant === 'heat' ? -0.35 - Math.random() * 0.4 : (Math.random() - 0.5) * 0.25,
      size: variant === 'rain' ? 1.5 : 1.5 + Math.random() * 2.5,
      alpha: 0.18 + Math.random() * 0.28,
    }));

    let rafId = 0;
    const draw = () => {
      if (visible && canvas.width > 0 && canvas.height > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.y < -10) p.y = canvas.height + 10;
          if (p.y > canvas.height + 10) p.y = -10;
          if (p.x < -10) p.x = canvas.width + 10;
          if (p.x > canvas.width + 10) p.x = -10;

          ctx.beginPath();
          if (variant === 'rain') {
            ctx.strokeStyle = `rgba(147, 197, 253, ${p.alpha})`;
            ctx.lineWidth = 1.2;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x - 2, p.y + 10);
            ctx.stroke();
          } else if (variant === 'heat') {
            ctx.fillStyle = `rgba(245, 158, 11, ${p.alpha})`;
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(148, 163, 184, ${p.alpha})`;
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    window.addEventListener('resize', resize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [variant, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
}
