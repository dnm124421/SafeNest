import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotionPref } from '../../lib/motion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animated SVG connector path for "From data to action".
 * Draws its stroke as the user scrolls through the section.
 */
export function DataToActionSVG() {
  const pathRef = useRef<SVGPathElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    const path = pathRef.current;
    const wrap = wrapRef.current;
    if (!path || !wrap || reducedMotion) return;

    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const tween = gsap.to(path, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: wrap,
        start: 'top 80%',
        end: 'bottom 45%',
        scrub: 0.6,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reducedMotion]);

  return (
    <div ref={wrapRef} aria-hidden="true" className="hidden md:block w-full h-10 -mb-2 px-16">
      <svg viewBox="0 0 900 40" fill="none" className="w-full h-full overflow-visible">
        <path
          d="M 40 20 C 200 20, 260 6, 450 20 C 640 34, 700 20, 860 20"
          stroke="currentColor"
          className="text-light-outline-variant dark:text-dark-outline-variant"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <path
          ref={pathRef}
          d="M 40 20 C 200 20, 260 6, 450 20 C 640 34, 700 20, 860 20"
          stroke="currentColor"
          className="text-light-primary dark:text-dark-primary"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="40" cy="20" r="5" className="fill-light-primary dark:fill-dark-primary" />
        <circle cx="450" cy="20" r="5" className="fill-light-primary dark:fill-dark-primary" />
        <circle cx="860" cy="20" r="5" className="fill-risk-safe" />
      </svg>
    </div>
  );
}
