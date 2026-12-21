import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const WELCOME_STEPS = [
  {
    img: '/images/home_desktop/image_12.png',
    title: 'Stay informed. Stay safe.',
    desc: 'Your companion for a safer tomorrow.',
  },
  {
    img: '/images/home_desktop/image_4.png',
    title: 'Get early warnings',
    desc: 'Receive timely alerts about heat, floods, air quality, and drought.',
  },
  {
    img: '/images/home_desktop/image_5.png',
    title: 'Know your risks',
    desc: 'Explore maps, live data, and insights for your ward.',
  },
  {
    img: '/images/home_desktop/image_6.png',
    title: 'Take action together',
    desc: 'Get guidance, share with others, and build a safer community.',
  },
];

interface WelcomeTourModalProps {
  open: boolean;
  onClose: () => void;
}

export function WelcomeTourModal({ open, onClose }: WelcomeTourModalProps) {
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    if (open) setStepIdx(0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleClose = () => {
    try {
      localStorage.setItem('ss_onboarded', '1');
    } catch {
      // ignore
    }
    onClose();
  };

  const step = WELCOME_STEPS[stepIdx];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-dusk-deep/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl max-w-md w-full overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="p-gutter-md flex items-center justify-between border-b border-light-outline-variant dark:border-dark-outline-variant">
              <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
                Welcome to SurakshaSetu
              </span>
              <button
                type="button"
                onClick={handleClose}
                className="min-h-[48px] px-3 font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant cursor-pointer"
              >
                Skip
              </button>
            </div>

            <div className="p-gutter-lg flex flex-col items-center text-center gap-gutter-md">
              <img
                src={step.img}
                width={320}
                height={175}
                alt={step.title}
                className="w-full h-44 object-cover rounded-lg"
              />
              <h3
                id="welcome-title"
                className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface"
              >
                {step.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {step.desc}
              </p>
              <div className="flex items-center gap-2" aria-label="Step progress">
                {WELCOME_STEPS.map((_, i) => (
                  <span
                    key={i}
                    className={`w-2.5 h-2.5 rounded-full ${
                      i === stepIdx
                        ? 'bg-light-primary dark:bg-dark-primary'
                        : 'bg-light-outline-variant dark:bg-dark-outline-variant'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="p-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                style={{ visibility: stepIdx === 0 ? 'hidden' : 'visible' }}
                className="min-h-[48px] px-5 py-2.5 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => {
                  if (stepIdx < WELCOME_STEPS.length - 1) {
                    setStepIdx((i) => i + 1);
                  } else {
                    handleClose();
                  }
                }}
                className="min-h-[48px] px-6 py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
              >
                {stepIdx === WELCOME_STEPS.length - 1 ? "Let's Get Started →" : 'Next →'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
