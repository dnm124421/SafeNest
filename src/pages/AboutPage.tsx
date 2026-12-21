import React, { useState } from 'react';
import { EyebrowHeading } from '../components/ui/EyebrowHeading';

const WORKFLOW = [
  {
    step: '01 • CHECK',
    title: 'Local sensors & gauges',
    desc: 'Reads IMD heat, rain, and ward water-level stations every 15 minutes.',
    img: '/images/about_contact_desktop/image_1.png',
    alt: 'Step 1: Check local weather and river gauges',
  },
  {
    step: '02 • SUGGEST',
    title: 'Plain 3-step draft',
    desc: 'Saathi turns technical readings into clear, jargon-free household steps.',
    img: '/images/about_contact_desktop/embedded_2.png',
    alt: 'Step 2: Saathi drafts plain-language advice',
  },
  {
    step: '03 • APPROVE',
    title: 'Human-approved',
    desc: 'A local ward coordinator verifies and signs off before any mass alert is sent.',
    img: '/images/about_contact_desktop/image_2.png',
    alt: 'Step 3: Ward coordinator reviews and approves',
  },
];

const POSES = [
  { img: '/images/about_contact_desktop/image_3.png', label: 'Welcome', alt: 'Saathi waving hello' },
  { img: '/images/about_contact_desktop/image_4.png', label: 'Checking', alt: 'Saathi searching' },
  { img: '/images/about_contact_desktop/image_5.png', label: 'Guiding', alt: 'Saathi pointing to safe place' },
  { img: '/images/about_contact_desktop/image_6.png', label: 'Updates', alt: 'Saathi holding phone' },
  { img: '/images/about_contact_desktop/image_7.png', label: 'Confirmed', alt: 'Saathi giving thumbs up' },
  { img: '/images/about_contact_desktop/image_8.png', label: 'Caution', alt: 'Saathi looking concerned' },
];

const ROLES = [
  {
    img: '/images/about_contact_desktop/image_9.png',
    title: 'Residents & families',
    desc: 'Quick risk check, nearest cooling shelter, and offline helplines.',
  },
  {
    img: '/images/about_contact_desktop/image_10.png',
    title: 'Ward coordinators',
    desc: 'Review evidence, edit plain-language drafts, and approve alerts.',
  },
  {
    img: '/images/about_contact_desktop/image_11.png',
    title: 'Field volunteers',
    desc: 'Verify blocked drains, open shelters, and log on-ground updates.',
  },
  {
    img: '/images/about_contact_desktop/image_12.png',
    title: 'Civic researchers',
    desc: 'Track ward heat islands and waterlogging patterns over time.',
  },
];

const PRIVACY = [
  { icon: 'lock', text: 'Never sell your number' },
  { icon: 'location_on', text: 'Ward-only location' },
  { icon: 'offline_pin', text: 'Works offline' },
  { icon: 'schedule', text: 'Clear timestamps' },
];

export function AboutPage() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() && !message.trim()) return;
    setSent(true);
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <div>
      {/* Illustrated Landscape Hero */}
      <section className="relative overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant min-h-[200px] flex items-center">
        <img
          src="/images/about_contact_desktop/embedded_1.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dusk-deep/65" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-page-margin md:px-page-margin-desktop py-gutter-lg md:py-gutter-2xl flex flex-col gap-gutter-sm md:gap-gutter-md">
          <div className="flex items-center gap-3">
            <span className="w-6 md:w-8 h-0.5 bg-white" />
            <span className="font-label text-label-sm uppercase tracking-eyebrow text-white/90">HOW IT WORKS</span>
          </div>
          <h1 className="font-display text-headline-lg-mobile md:text-display-lg font-extrabold text-white leading-tight tracking-tight max-w-4xl">
            Local advice, <span className="font-serif italic font-semibold text-blue-200">checked by people.</span>
          </h1>
          <p className="hidden md:block font-body text-body-lg text-white/90 max-w-xl">
            Plain-language guidance built from ward sensors and reviewed by a human coordinator before any alert goes out.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl md:gap-gutter-2xl">
        {/* 3-Step Visual Workflow */}
        <section className="flex flex-col gap-gutter-md md:gap-gutter-lg">
          <EyebrowHeading
            eyebrow="THREE STEPS"
            title={
              <>
                From sensor to{' '}
                <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">
                  safe action.
                </span>
              </>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-gutter-lg">
            {WORKFLOW.map((w) => (
              <article
                key={w.step}
                className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-3 md:p-gutter-lg flex md:flex-col items-center md:items-stretch gap-3 shadow-sm"
              >
                <img
                  src={w.img}
                  alt={w.alt}
                  loading="lazy"
                  className="w-20 h-20 md:w-full md:h-44 object-contain rounded-xl bg-light-surface-container dark:bg-dark-surface-container shrink-0"
                />
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-label-sm text-light-primary dark:text-dark-primary font-bold">
                    {w.step}
                  </span>
                  <h3 className="font-title text-title-md md:text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    {w.title}
                  </h3>
                  <p className="font-body text-label-md md:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {w.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Meet Saathi: 6-Pose Row */}
        <section className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-md md:p-gutter-xl flex flex-col gap-gutter-md md:gap-gutter-lg shadow-sm">
          <div>
            <EyebrowHeading
              eyebrow="COMPANION GUIDE"
              title={
                <>
                  Meet{' '}
                  <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">
                    Saathi.
                  </span>
                </>
              }
            />
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              Your calm neighbourhood helper across search, alerts, and daily check-ins (never placed on emergency SOS controls).
            </p>
          </div>
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-2 md:gap-gutter-md text-center">
            {POSES.map((p) => (
              <div
                key={p.label}
                className="bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-2 md:p-3 flex flex-col items-center gap-1.5"
              >
                <img src={p.img} alt={p.alt} loading="lazy" className="h-16 md:h-24 w-auto object-contain" />
                <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                  {p.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Four Roles */}
        <section className="flex flex-col gap-gutter-md md:gap-gutter-lg">
          <EyebrowHeading
            eyebrow="BUILT FOR EVERYONE"
            title={
              <>
                Four roles,{' '}
                <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">
                  one shared view.
                </span>
              </>
            }
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm md:gap-gutter-md">
            {ROLES.map((r) => (
              <article
                key={r.title}
                className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-3 md:p-gutter-md flex flex-col gap-2 md:gap-3 shadow-sm"
              >
                <img
                  src={r.img}
                  alt={r.title}
                  loading="lazy"
                  className="w-full h-24 md:h-36 object-contain rounded-xl bg-light-surface-container dark:bg-dark-surface-container"
                />
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">{r.title}</h3>
                <p className="hidden md:block font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {r.desc}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 4-Column Privacy Icon Row */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {PRIVACY.map((item) => (
            <div
              key={item.text}
              className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-md flex items-center gap-3 shadow-sm"
            >
              <span className="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary" aria-hidden="true">
                {item.icon}
              </span>
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                {item.text}
              </span>
            </div>
          ))}
        </section>

        {/* Closing Band: Let's talk. we listen. */}
        <section className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center shadow-sm">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-extrabold text-light-on-surface dark:text-dark-on-surface leading-tight">
              Let&apos;s talk.{' '}
              <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">
                we listen.
              </span>
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Report wrong information, ask a question, or join your ward volunteer team.
            </p>
            <button
              type="button"
              onClick={() => setMessage('I would like to volunteer for Ward 4.')}
              className="inline-flex items-center justify-center self-start min-h-[48px] px-gutter-lg py-2.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-label text-label-lg cursor-pointer mt-2"
            >
              Become a volunteer
            </button>
          </div>

          <form onSubmit={handleSend} className="lg:col-span-7 flex flex-col gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name or ward"
                aria-label="Your name or ward"
                className="min-h-[48px] rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant px-4 font-body text-body-md"
              />
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Phone or email (optional)"
                aria-label="Phone or email"
                className="min-h-[48px] rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant px-4 font-body text-body-md"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                aria-label="Your message"
                className="flex-1 min-w-0 min-h-[48px] rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant px-4 font-body text-body-md"
              />
              <button
                type="submit"
                className="min-h-[48px] px-gutter-xl py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg cursor-pointer"
              >
                {sent ? 'Sent ✓' : 'Send'}
              </button>
            </div>
            {sent && (
              <p role="status" className="font-label text-label-md text-risk-safe">
                Thank you! Your message was recorded for Ward 4 coordinators (Demo).
              </p>
            )}
          </form>
        </section>

        {/* Collapsed FAQ Accordion */}
        <section className="flex flex-col gap-3">
          <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            Frequently asked questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            <details className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-md">
              <summary className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface cursor-pointer">
                Who approves mass alerts?
              </summary>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                A verified local ward coordinator reviews every alert before sending.
              </p>
            </details>
            <details className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-md">
              <summary className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface cursor-pointer">
                Does it work offline?
              </summary>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                Yes. Saved guides, helplines, and your last map stay on your device.
              </p>
            </details>
            <details className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-md">
              <summary className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface cursor-pointer">
                Is SOS sent automatically?
              </summary>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                Never. You must hold for 3 seconds and confirm on your phone.
              </p>
            </details>
          </div>
        </section>
      </main>
    </div>
  );
}
