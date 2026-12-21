import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUp, Droplets, Languages, Mic, PhoneCall, ShieldCheck, Snowflake, Umbrella } from 'lucide-react';
import { RiskBadge, RiskLevel } from '../components/ui/RiskBadge';
import { setAppLanguage } from '../i18n';

interface AnswerPreset {
  prompt: string;
  verdictLead: string;
  verdictAccent: string;
  level: RiskLevel;
  badge: string;
  steps: { Icon: React.ComponentType<{ className?: string }>; title: string; desc: string }[];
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
      { Icon: Droplets, title: '1. Hydrate', desc: '1 glass of water hourly.' },
      { Icon: Umbrella, title: '2. Shade', desc: 'Avoid 12–4 PM sun.' },
      { Icon: Snowflake, title: '3. Cooling', desc: 'Lokmanya Hall 450 m.' },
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
      { Icon: Droplets, title: '1. Nala Crossing', desc: 'Drainage work near Lane 3.' },
      { Icon: Umbrella, title: '2. Alternate', desc: 'Use Station Road high ground.' },
      { Icon: Snowflake, title: '3. Timing', desc: 'Rain watch starts 17:00 IST.' },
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
      { Icon: Droplets, title: '1. Before 8 AM', desc: 'Reduces midday evaporation.' },
      { Icon: Umbrella, title: '2. Mulch', desc: 'Keep soil covered around roots.' },
      { Icon: Snowflake, title: '3. Heat peak', desc: '42°C peak expected 13:00–16:00.' },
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
  const curLang = (i18n.language || 'en').split('-')[0] as 'en' | 'hi' | 'mr';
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
      {/* Compact Editorial Header */}
      <section className="bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-eyebrow text-light-primary dark:text-dark-primary font-bold">
              ASK SAATHI
            </span>
            <h1 className="font-display text-headline-lg-mobile md:text-headline-md font-extrabold text-light-on-surface dark:text-dark-on-surface leading-tight mt-0.5">
              Clear answers. <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">In time.</span>
            </h1>
          </div>

          <div className="inline-flex items-center gap-2.5 bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-full px-3.5 py-1.5 shrink-0">
            <img
              src="/images/ai_assistant_desktop/embedded_2.png"
              width={28}
              height={36}
              alt="Saathi"
              className="w-7 h-auto"
            />
            <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
              Saathi is online
            </span>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-gutter-md md:py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Context & Privacy Rail */}
        <aside className="lg:col-span-4 flex flex-col gap-4">
          <article className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-eyebrow text-light-on-surface-variant dark:text-dark-on-surface-variant">
                YOUR AREA
              </span>
              <RiskBadge level="high" label="High" />
            </div>
            <div>
              <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Pune • Ward 4
              </h2>
              <p className="font-mono text-label-sm text-light-outline dark:text-dark-outline tabular-nums">
                Updated 10:42 • Demo
              </p>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant border-t border-light-outline-variant dark:border-dark-outline-variant pt-3">
              Grounded in local IMD readings and ward coordinator rules.
            </p>
          </article>

          <article className="bg-light-surface-container dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-4 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Your chats stay private
              </h3>
              <p className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                Questions stay on your device and are never sold or shared.
              </p>
            </div>
          </article>

          <a
            href="tel:112"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-full bg-risk-severe text-on-risk-severe font-label text-label-md"
          >
            <PhoneCall className="w-4 h-4" aria-hidden="true" />
            <span>Emergency? Call 112</span>
          </a>
        </aside>

        {/* Right Main Assistant Area */}
        <section className="lg:col-span-8 flex flex-col gap-5">
          {/* Inline Quick Prompts */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant mr-1">
              Quick ask:
            </span>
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
                  className={`min-h-[42px] px-4 py-1.5 rounded-full font-label text-label-md cursor-pointer transition-colors duration-state-change ${
                    active
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary'
                  }`}
                >
                  {preset.prompt}
                </button>
              );
            })}
          </div>

          {/* Editorial Verdict Card */}
          <article className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 md:p-7 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-headline-md font-extrabold text-light-on-surface dark:text-dark-on-surface">
                {selected.verdictLead}{' '}
                <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">
                  {selected.verdictAccent}
                </span>
              </h2>
              <RiskBadge level={selected.level} label={selected.badge} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-light-outline-variant dark:divide-dark-outline-variant border border-light-outline-variant dark:border-dark-outline-variant rounded-lg bg-light-surface-container/50 dark:bg-dark-surface-container/50">
              {selected.steps.map(({ Icon, title, desc }) => (
                <div key={title} className="p-4 flex md:flex-col items-center md:items-start gap-3 md:gap-1.5">
                  <Icon className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {title}
                    </span>
                    <span className="block font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-light-outline-variant dark:border-dark-outline-variant pt-4">
              <button
                type="button"
                onClick={() => setSentPhone(true)}
                className="min-h-[44px] px-4 py-2 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-primary dark:text-dark-primary cursor-pointer hover:border-light-primary"
              >
                {sentPhone ? 'Saved for SMS • Demo ✓' : 'Send to my phone'}
              </button>
              <div className="flex items-center gap-2">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Helpful?
                </span>
                <button
                  type="button"
                  onClick={() => setHelpful(true)}
                  className={`min-h-[44px] px-4 rounded-full font-label text-label-md cursor-pointer ${
                    helpful
                      ? 'bg-risk-safe text-on-risk-safe'
                      : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {helpful ? 'Thanks ✓' : 'Yes'}
                </button>
              </div>
            </div>

            <p className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant bg-light-surface-container dark:bg-dark-surface-container rounded-lg px-3.5 py-2.5">
              Note: Saathi cannot confirm unverified rumours—check official ward updates on Alerts.
            </p>

            <p className="font-mono text-label-sm text-light-outline dark:text-dark-outline tabular-nums">
              {selected.source}
            </p>
          </article>

          {/* Floating Pill Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-full p-2 flex items-center gap-2 shadow-sm"
          >
            <button
              type="button"
              onClick={() => setAppLanguage(LANGS[(langIdx + 1) % LANGS.length])}
              aria-label="Switch language"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-full bg-light-surface-container dark:bg-dark-surface-container font-label text-label-sm text-light-on-surface dark:text-dark-on-surface shrink-0 cursor-pointer"
            >
              <Languages className="w-4 h-4 text-light-primary dark:text-dark-primary" aria-hidden="true" />
              <span>{LANGS[langIdx].toUpperCase()}</span>
            </button>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask Saathi about heat, flooded roads, or crops..."
              aria-label="Ask a question"
              className="flex-1 min-w-0 min-h-[44px] border-0 bg-transparent px-2 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setQuery('Safe to go out?')}
              aria-label="Suggest prompt"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-primary dark:text-dark-primary shrink-0 cursor-pointer"
            >
              <Mic className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="submit"
              aria-label="Send question"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shrink-0 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
