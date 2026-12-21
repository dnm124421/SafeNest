import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RiskBadge, RiskLevel } from '../components/ui/RiskBadge';
import { setAppLanguage } from '../i18n';

interface AnswerPreset {
  prompt: string;
  verdictLead: string;
  verdictAccent: string;
  level: RiskLevel;
  badge: string;
  steps: { icon: string; title: string; desc: string }[];
  source: string;
}

const PRESETS: AnswerPreset[] = [
  {
    prompt: 'Safe to go out?',
    verdictLead: 'Avoid outdoor travel',
    verdictAccent: 'now.',
    level: 'high',
    badge: 'High',
    steps: [
      { icon: 'water_drop', title: '1. Hydrate', desc: '1 glass of water hourly.' },
      { icon: 'umbrella', title: '2. Shade', desc: 'Avoid 12–4 PM sun.' },
      { icon: 'ac_unit', title: '3. Cooling', desc: 'Lokmanya Hall 450 m.' },
    ],
    source: 'Source: IMD Pune • 42°C (feels like 45°C) • 10:42 • Demo',
  },
  {
    prompt: 'Roads to avoid?',
    verdictLead: 'Avoid low-lying',
    verdictAccent: 'lanes.',
    level: 'caution',
    badge: 'Caution',
    steps: [
      { icon: 'flood', title: '1. Nala Crossing', desc: 'Drainage work near Lane 3.' },
      { icon: 'alt_route', title: '2. Alternate', desc: 'Use Station Road high ground.' },
      { icon: 'schedule', title: '3. Timing', desc: 'Rain watch starts 17:00 IST.' },
    ],
    source: 'Source: Ward 4 River Gauge • 10:42 • Demo',
  },
  {
    prompt: 'Water my crop?',
    verdictLead: 'Irrigate early',
    verdictAccent: 'morning.',
    level: 'safe',
    badge: 'Safe',
    steps: [
      { icon: 'wb_twilight', title: '1. Before 8 AM', desc: 'Reduces midday evaporation.' },
      { icon: 'water_drop', title: '2. Drip / Root', desc: 'Keep soil covered with mulch.' },
      { icon: 'thermostat', title: '3. Heat peak', desc: '42°C peak expected 13:00–16:00.' },
    ],
    source: 'Source: Agri-Met Pune • Ward 4 • Demo',
  },
];

const LANGS = ['en', 'hi', 'mr'] as const;

export function AssistantPage() {
  const { i18n } = useTranslation();
  const [selected, setSelected] = useState<AnswerPreset>(PRESETS[0]);
  const [query, setQuery] = useState('');
  const [sentPhone, setSentPhone] = useState(false);
  const [helpful, setHelpful] = useState(false);
  const curLang = ((i18n.language || 'en').split('-')[0] as 'en' | 'hi' | 'mr');
  const langIdx = Math.max(0, LANGS.indexOf(curLang));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    const lower = q.toLowerCase();
    if (lower.includes('road') || lower.includes('flood') || lower.includes('rain')) {
      setSelected(PRESETS[1]);
    } else if (lower.includes('crop') || lower.includes('water') || lower.includes('farm')) {
      setSelected(PRESETS[2]);
    } else {
      setSelected({
        ...PRESETS[0],
        verdictLead: 'Check local advisory',
        verdictAccent: 'first.',
        source: `Answered for "${q}" • Ward 4 • Demo`,
      });
    }
    setQuery('');
    setSentPhone(false);
    setHelpful(false);
  };

  return (
    <div className="pb-20 lg:pb-0">
      {/* Page Header Banner */}
      <section className="relative h-28 md:h-44 overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant">
        <img
          src="/images/ai_assistant_desktop/embedded_1.png"
          width={1672}
          height={502}
          alt="Sunny village landscape with river and temple"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dusk-deep/90 via-dusk-mid/80 to-dusk-deep/65" />
        <div className="relative z-10 max-w-7xl mx-auto h-full px-page-margin md:px-page-margin-desktop flex items-center justify-between gap-gutter-lg">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-0.5 bg-white" />
              <span className="font-label text-label-sm uppercase tracking-eyebrow text-white/90">
                ASK SAATHI
              </span>
            </div>
            <h1 className="font-display text-headline-lg-mobile md:text-headline-lg font-extrabold text-white leading-tight">
              <span className="md:hidden">
                Ask <span className="font-serif italic text-dark-primary">Saathi</span>
              </span>
              <span className="hidden md:inline">
                Clear answers. <span className="font-serif italic text-dark-primary">In time.</span>
              </span>
            </h1>
          </div>

          <div className="flex items-center gap-3 bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl px-3 md:px-4 py-2 shadow-sm">
            <img
              src="/images/ai_assistant_desktop/embedded_2.png"
              width={48}
              height={63}
              alt="Saathi waving"
              className="w-9 md:w-12 h-auto"
            />
            <span className="hidden sm:inline font-label text-label-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
              Saathi is online
            </span>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-gutter-md md:py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-start">
        {/* Left Side Context & Privacy Panel */}
        <aside className="lg:col-span-4 flex flex-col gap-gutter-md">
          <details className="lg:hidden bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-3">
            <summary className="font-label text-label-md text-light-primary dark:text-dark-primary cursor-pointer">
              Your chats stay private
            </summary>
            <div className="mt-2 flex items-center gap-3">
              <img
                src="/images/ai_assistant_desktop/image_1.png"
                width={80}
                height={64}
                loading="lazy"
                alt="Saathi checking a phone with privacy shields"
                className="w-20 h-16 rounded-lg object-cover shrink-0"
              />
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Questions stay on your device and are never sold.
              </p>
            </div>
          </details>

          <article className="hidden lg:flex bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-lg flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm uppercase tracking-eyebrow text-light-primary dark:text-dark-primary">
                YOUR AREA
              </span>
              <RiskBadge level="high" label="High" />
            </div>
            <div>
              <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Pune • Ward 4
              </h2>
              <p className="font-mono text-mono-md text-light-outline dark:text-dark-outline tabular-nums">
                Updated 10:42 • Demo
              </p>
            </div>
            <div className="flex items-center gap-3 bg-light-surface-container dark:bg-dark-surface-container rounded-xl p-3">
              <img
                src="/images/ai_assistant_desktop/embedded_3.png"
                width={44}
                height={72}
                loading="lazy"
                alt="Saathi looking up local data"
                className="w-11 h-auto shrink-0"
              />
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Looking up local IMD sensors &amp; coordinator rules.
              </p>
            </div>
          </article>

          <article className="hidden lg:flex bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl overflow-hidden flex-col">
            <img
              src="/images/ai_assistant_desktop/image_1.png"
              width={400}
              height={300}
              loading="lazy"
              alt="Saathi checking a phone protected by three privacy shields"
              className="w-full h-40 object-cover"
            />
            <div className="p-gutter-md">
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Your chats stay private.
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                Questions stay on your device and are never sold or shared.
              </p>
            </div>
          </article>

          <a
            href="tel:112"
            className="hidden lg:inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-3 rounded-full bg-risk-severe text-on-risk-severe font-label text-label-lg"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              emergency
            </span>
            <span>Emergency? Call 112</span>
          </a>
        </aside>

        {/* Right Main Assistant Area */}
        <section className="lg:col-span-8 flex flex-col gap-gutter-md lg:gap-gutter-lg">
          {/* 3 Suggestion Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xs md:gap-gutter-md">
            {PRESETS.map((preset) => {
              const active = selected.prompt === preset.prompt;
              return (
                <button
                  key={preset.prompt}
                  type="button"
                  onClick={() => {
                    setSelected(preset);
                    setSentPhone(false);
                    setHelpful(false);
                  }}
                  className={`bg-light-surface dark:bg-dark-surface border rounded-xl p-3 md:p-gutter-md flex items-center justify-between gap-2 text-left cursor-pointer transition-colors duration-state-change ${
                    active
                      ? 'border-light-primary dark:border-dark-primary ring-1 ring-light-primary dark:ring-dark-primary'
                      : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary'
                  }`}
                >
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {preset.prompt}
                  </span>
                  <span className="inline-flex items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Verdict-First Answer Card */}
          <article className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-md md:p-gutter-xl flex flex-col gap-gutter-md md:gap-gutter-lg shadow-sm">
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex items-center gap-3">
                <img
                  src="/images/ai_assistant_desktop/image_2.png"
                  width={48}
                  height={60}
                  loading="lazy"
                  alt="Saathi pointing to suggested actions"
                  className="w-10 md:w-12 h-auto shrink-0"
                />
                <h2 className="font-display text-title-lg md:text-headline-md font-extrabold text-light-on-surface dark:text-dark-on-surface">
                  {selected.verdictLead}{' '}
                  <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">
                    {selected.verdictAccent}
                  </span>
                </h2>
              </div>
              <RiskBadge level={selected.level} label={selected.badge} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xs md:gap-gutter-md">
              {selected.steps.map((s) => (
                <div
                  key={s.title}
                  className="bg-light-surface-container dark:bg-dark-surface-container rounded-xl p-3 md:p-gutter-md flex md:flex-col items-center md:items-start gap-3 md:gap-1"
                >
                  <span
                    className="material-symbols-outlined text-title-lg md:text-headline-md text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  >
                    {s.icon}
                  </span>
                  <div>
                    <span className="block font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {s.title}
                    </span>
                    <span className="block font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {s.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Send to Phone + Feedback */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant dark:border-dark-outline-variant pt-gutter-md">
              <div className="flex items-center gap-2">
                <img
                  src="/images/ai_assistant_desktop/image_3.png"
                  width={40}
                  height={64}
                  loading="lazy"
                  alt="Saathi holding a phone"
                  className="w-8 md:w-10 h-auto"
                />
                <button
                  type="button"
                  onClick={() => setSentPhone(true)}
                  className="min-h-[48px] px-4 py-2 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-primary dark:text-dark-primary cursor-pointer hover:border-light-primary transition-colors duration-state-change"
                >
                  {sentPhone ? 'Saved for SMS • Demo ✓' : 'Send to my phone'}
                </button>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src="/images/ai_assistant_desktop/image_4.png"
                  width={40}
                  height={52}
                  loading="lazy"
                  alt="Saathi giving thumbs up"
                  className="w-8 md:w-10 h-auto"
                />
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Helpful?
                </span>
                <button
                  type="button"
                  onClick={() => setHelpful(true)}
                  className={`min-h-[48px] px-4 rounded-full font-label text-label-md cursor-pointer transition-colors duration-state-change ${
                    helpful
                      ? 'bg-risk-safe text-on-risk-safe'
                      : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {helpful ? 'Thanks ✓' : 'Yes'}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-3">
              <img
                src="/images/ai_assistant_desktop/image_5.png"
                width={40}
                height={60}
                loading="lazy"
                alt="Saathi looking cautious"
                className="w-10 h-auto shrink-0"
              />
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                I can&apos;t confirm unverified rumours—check official ward updates on Alerts.
              </p>
            </div>

            <p className="font-mono text-mono-md text-light-outline dark:text-dark-outline tabular-nums">
              {selected.source}
            </p>
          </article>

          <a
            href="tel:112"
            className="lg:hidden inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-3 rounded-full bg-risk-severe text-on-risk-severe font-label text-label-lg w-full"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              emergency
            </span>
            <span>Emergency? Call 112</span>
          </a>

          {/* Floating Pill Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-full p-2 flex items-center gap-gutter-sm shadow-sm"
          >
            <button
              type="button"
              onClick={() => setAppLanguage(LANGS[(langIdx + 1) % LANGS.length])}
              aria-label="Switch language"
              className="inline-flex items-center gap-1 min-h-[48px] px-3 rounded-full bg-light-surface-container dark:bg-dark-surface-container font-label text-label-md text-light-on-surface dark:text-dark-on-surface shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-label-lg text-light-primary dark:text-dark-primary" aria-hidden="true">
                translate
              </span>
              <span>{LANGS[langIdx].toUpperCase()}</span>
            </button>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask Saathi about heat, flooded roads, or crops..."
              aria-label="Ask a question"
              className="flex-1 min-w-0 min-h-[48px] border-0 bg-transparent px-2 md:px-gutter-md font-body text-body-md md:text-body-lg text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none"
            />
            <button
              type="button"
              aria-label="Voice input"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-primary dark:text-dark-primary shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                mic
              </span>
            </button>
            <button
              type="submit"
              aria-label="Send question"
              className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_upward
              </span>
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
