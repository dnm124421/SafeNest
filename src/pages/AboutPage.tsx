import React, { useState } from 'react';
import { Clock, Lock, MapPin, WifiOff } from 'lucide-react';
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
  { Icon: Lock, text: 'Never sell your number' },
  { Icon: MapPin, text: 'Ward-only location' },
  { Icon: WifiOff, text: 'Works offline' },
  { Icon: Clock, text: 'Clear timestamps' },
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
    <div className="pb-24 lg:pb-0">
      {/* Compact Editorial Header */}
      <section className="bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-6 md:py-8">
          <span className="font-mono text-[11px] uppercase tracking-eyebrow text-light-primary dark:text-dark-primary font-bold">
            HOW IT WORKS
          </span>
          <h1 className="font-display text-headline-lg-mobile md:text-headline-lg font-extrabold text-light-on-surface dark:text-dark-on-surface leading-tight tracking-tight max-w-3xl mt-1">
            Local advice, <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">checked by people.</span>
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl mt-2">
            Plain-language guidance built from ward sensors and reviewed by a human coordinator before any alert goes out.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl">
        {/* 3-Step Visual Ledger */}
        <section className="flex flex-col gap-4">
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
          <div className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-light-outline-variant dark:divide-dark-outline-variant overflow-hidden">
            {WORKFLOW.map((w) => (
              <article key={w.step} className="p-4 md:p-5 flex md:flex-col items-center md:items-stretch gap-3">
                <img
                  src={w.img}
                  alt={w.alt}
                  loading="lazy"
                  className="w-20 h-20 md:w-full md:h-40 object-contain rounded-lg bg-light-surface-container dark:bg-dark-surface-container shrink-0"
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

        {/* Meet Saathi: 6-Pose Strip */}
        <section className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 md:p-6 flex flex-col gap-4">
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
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-2.5 text-center">
            {POSES.map((p) => (
              <div
                key={p.label}
                className="bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-2.5 flex flex-col items-center gap-1.5"
              >
                <img src={p.img} alt={p.alt} loading="lazy" className="h-16 md:h-20 w-auto object-contain" />
                <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                  {p.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Four Roles Directory */}
        <section className="flex flex-col gap-4">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ROLES.map((r) => (
              <article
                key={r.title}
                className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-4 flex items-center gap-4"
              >
                <img
                  src={r.img}
                  alt={r.title}
                  loading="lazy"
                  className="w-20 h-20 object-contain rounded-lg bg-light-surface-container dark:bg-dark-surface-container shrink-0"
                />
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">{r.title}</h3>
                  <p className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                    {r.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Privacy Guarantees Strip */}
        <section className="bg-light-surface-container dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-light-outline-variant dark:divide-dark-outline-variant overflow-hidden">
          {PRIVACY.map(({ Icon, text }) => (
            <div key={text} className="p-4 flex items-center gap-3">
              <Icon className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                {text}
              </span>
            </div>
          ))}
        </section>

        {/* Closing Band: Let's talk. we listen. */}
        <section className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <h2 className="font-display text-headline-lg-mobile md:text-headline-md font-extrabold text-light-on-surface dark:text-dark-on-surface leading-tight">
              Let&apos;s talk.{' '}
              <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">
                we listen.
              </span>
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Report wrong information, ask a question, or join your ward volunteer team.
            </p>
            <button
              type="button"
              onClick={() => setMessage('I would like to volunteer for Ward 4.')}
              className="inline-flex items-center justify-center self-start min-h-[44px] px-5 py-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-label text-label-md cursor-pointer mt-1"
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
                className="min-h-[44px] rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant px-4 font-body text-body-md"
              />
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Phone or email (optional)"
                aria-label="Phone or email"
                className="min-h-[44px] rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant px-4 font-body text-body-md"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                aria-label="Your message"
                className="flex-1 min-w-0 min-h-[44px] rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant px-4 font-body text-body-md"
              />
              <button
                type="submit"
                className="min-h-[44px] px-6 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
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

        {/* FAQ */}
        <section className="flex flex-col gap-3">
          <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            Frequently asked questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <details className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-4">
              <summary className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface cursor-pointer">
                Who approves mass alerts?
              </summary>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                A verified local ward coordinator reviews every alert before sending.
              </p>
            </details>
            <details className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-4">
              <summary className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface cursor-pointer">
                Does it work offline?
              </summary>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                Yes. Saved guides, helplines, and your last map stay on your device.
              </p>
            </details>
            <details className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-4">
              <summary className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface cursor-pointer">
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
