import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  ShieldAlert,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { RiskBadge } from '../components/ui/RiskBadge';
import { EyebrowHeading } from '../components/ui/EyebrowHeading';
import { buildAlertsSpeech, isSpeechSupported, speakText, stopSpeech } from '../utils/speechUtils';

const INITIAL_STEPS = [
  { id: 'water', label: 'Fill 20 L drinking water', done: true },
  { id: 'neighbour', label: 'Check elderly neighbour', done: true },
  { id: 'charge', label: 'Charge phone & torch', done: false },
  { id: 'pack', label: 'Pack ID & medicines', done: false },
];

export function AlertsPage() {
  const { t, i18n } = useTranslation();
  const [filter, setFilter] = useState<'all' | 'active'>('all');
  const [markedSafe, setMarkedSafe] = useState(false);
  const [steps, setSteps] = useState(INITIAL_STEPS);
  const [queueState, setQueueState] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const [speaking, setSpeaking] = useState(false);

  const handleReadAloud = async () => {
    if (speaking) {
      stopSpeech();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    await speakText(buildAlertsSpeech(steps), i18n.language);
    setSpeaking(false);
  };

  const doneCount = steps.filter((s) => s.done).length;
  const circumference = 157;
  const dashOffset = circumference - (doneCount / steps.length) * circumference;

  const toggleStep = (id: string) => {
    setSteps((prev) => prev.map((s) => (s.id === id ? { ...s, done: !s.done } : s)));
  };

  return (
    <div className="pb-24 lg:pb-0">
      {/* Compact Editorial Header */}
      <section className="bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-eyebrow text-light-primary dark:text-dark-primary font-bold">
              ALERTS &amp; ACTION PLAN • WARD 4
            </span>
            <h1 className="font-display text-headline-lg-mobile md:text-headline-md font-extrabold text-light-on-surface dark:text-dark-on-surface leading-tight mt-0.5">
              What&apos;s happening <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">near you.</span>
            </h1>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {isSpeechSupported() && (
              <button
                type="button"
                onClick={handleReadAloud}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md cursor-pointer"
              >
                {speaking ? (
                  <Square className="w-4 h-4 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-4 h-4 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                )}
                <span>{speaking ? t('alerts.stopReading', 'Stop reading') : t('alerts.readAloud', 'Read aloud')}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setMarkedSafe(true)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-risk-safe text-on-risk-safe font-label text-label-md cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>{markedSafe ? 'Marked safe ✓' : t('alerts.iAmSafe', 'I am safe')}</span>
            </button>
            <Link
              to="/sos"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-risk-severe text-on-risk-severe font-label text-label-md"
            >
              <ShieldAlert className="w-4 h-4" aria-hidden="true" />
              <span>{t('alerts.needHelp', 'Need help')}</span>
            </Link>
          </div>
        </div>

        {/* Sub-nav filter bar */}
        <div className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop pb-3 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`min-h-[40px] px-4 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer ${
              filter === 'all'
                ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface'
            }`}
          >
            All alerts (3)
          </button>
          <button
            type="button"
            onClick={() => setFilter('active')}
            className={`min-h-[40px] px-4 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer ${
              filter === 'active'
                ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface'
            }`}
          >
            Active only
          </button>
          <a
            href="#my-plan"
            className="inline-flex items-center min-h-[40px] px-4 py-1.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-label-sm whitespace-nowrap shrink-0"
          >
            My plan
          </a>
          <a
            href="#coordinator"
            className="inline-flex items-center min-h-[40px] px-4 py-1.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-label-sm whitespace-nowrap shrink-0"
          >
            Coordinator queue
          </a>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl">
        {/* Alert Cards (2 cols on tablet 768px to prevent squish, 3 cols on desktop) */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <article className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden flex flex-col">
            <div className="h-36 bg-light-surface-container dark:bg-dark-surface-container relative overflow-hidden">
              <img
                src="/images/alerts_action_plan_desktop/image_1.png"
                alt=""
                className="w-full h-full object-cover object-[50%_60%]"
              />
              <RiskBadge level="high" label="High • Heatwave" className="absolute top-3 left-3" />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Afternoon heat advisory
                </h2>
                <p className="font-mono text-label-sm tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Ward 4 • 10:30 • Demo
                </p>
                <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Approved by Meera K.
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  3 steps in plan
                </span>
                <a
                  href="#my-plan"
                  aria-label="Open heatwave actions"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                >
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          <article className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden flex flex-col">
            <div className="h-36 bg-dusk-deep relative overflow-hidden">
              <img
                src="/images/alerts_action_plan_desktop/image_2.png"
                alt=""
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-dusk-deep/45" aria-hidden="true" />
              <RiskBadge level="caution" label="Caution • Heavy rain" className="absolute top-3 left-3" />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Evening rain watch
                </h2>
                <p className="font-mono text-label-sm tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Riverbank • 17:00 • Demo
                </p>
                <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Approved by R. Deshmukh
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Check drains
                </span>
                <a
                  href="#my-plan"
                  aria-label="Open rain watch actions"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                >
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {filter === 'all' && (
            <article className="bg-light-surface dark:bg-dark-surface border border-dashed border-light-outline dark:border-dark-outline rounded-xl overflow-hidden flex flex-col justify-between">
              <div className="h-36 bg-light-surface-container dark:bg-dark-surface-container relative flex items-center justify-center p-4">
                <img
                  src="/images/alerts_action_plan_desktop/embedded_2.png"
                  alt="Calm neighbourhood with no active alerts"
                  className="h-full w-auto object-contain"
                />
                <RiskBadge level="safe" label="Safe • Calm preview" className="absolute top-3 left-3" />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    No active alerts.
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Calm-day status and last verified sensor check for Ward 4.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <span className="font-mono text-label-sm tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Last check 10:30
                  </span>
                  <CheckCircle2 className="w-5 h-5 text-risk-safe" aria-hidden="true" />
                </div>
              </div>
            </article>
          )}
        </section>

        {/* Monitored Hazards Ledger */}
        <section className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-light-outline-variant dark:divide-dark-outline-variant">
          <div className="p-4 flex items-center gap-4">
            <img
              src="/images/alerts_action_plan_desktop/image_3.png"
              alt=""
              className="w-16 h-16 rounded-lg object-cover shrink-0"
            />
            <div className="flex flex-col gap-1">
              <RiskBadge level="safe" label="Safe • Air quality" className="self-start" />
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                AQI 64 — Moderate
              </p>
              <p className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No mask advisory needed today • Demo
              </p>
            </div>
          </div>
          <div className="p-4 flex items-center gap-4">
            <img
              src="/images/alerts_action_plan_desktop/image_4.png"
              alt=""
              className="w-16 h-16 rounded-lg object-cover shrink-0"
            />
            <div className="flex flex-col gap-1">
              <RiskBadge level="safe" label="Safe • Reservoir" className="self-start" />
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Ward 4 supply normal
              </p>
              <p className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Evening tanker schedule unchanged • Demo
              </p>
            </div>
          </div>
        </section>

        {/* My Plan Checklist */}
        <section
          id="my-plan"
          className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 md:p-6 flex flex-col gap-5"
        >
          <div className="flex items-center gap-4">
            <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
                <circle cx="32" cy="32" r="25" fill="none" stroke="#E2E8F0" strokeWidth="6" />
                <circle
                  cx="32"
                  cy="32"
                  r="25"
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth="6"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute font-mono text-label-sm font-bold tabular-nums text-light-primary dark:text-dark-primary">
                {doneCount}/{steps.length}
              </span>
            </div>
            <EyebrowHeading
              eyebrow="MY PLAN"
              title={
                <>
                  Personal <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">action steps.</span>
                </>
              }
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {steps.map((step) => (
              <label
                key={step.id}
                className="flex items-center gap-3 bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-3.5 min-h-[56px] cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={step.done}
                  onChange={() => toggleStep(step.id)}
                  className="w-5 h-5 rounded-sm text-light-primary bg-light-surface border-light-outline focus:ring-light-primary shrink-0"
                />
                <span
                  className={`font-body text-body-md ${
                    step.done
                      ? 'line-through text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      : 'text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {step.label}
                </span>
              </label>
            ))}
          </div>
        </section>

        {/* Coordinator Queue */}
        <section
          id="coordinator"
          className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 md:p-6 flex flex-col gap-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/alerts_action_plan_desktop/image_5.png"
                alt="Coordinator reviewing and approving an alert"
                className="w-12 h-12 rounded-lg object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
              />
              <EyebrowHeading
                eyebrow="COORDINATOR QUEUE"
                title={
                  <>
                    Human-approved{' '}
                    <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">
                      before sending.
                    </span>
                  </>
                }
              />
            </div>
            <span className="font-mono text-label-sm px-3 py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Mass SMS: Simulated
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-label text-label-sm">
            <span className="px-3 py-1.5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container">
              1. Draft ✓
            </span>
            <ChevronRight className="w-4 h-4 text-light-outline" aria-hidden="true" />
            <span className="px-3 py-1.5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container">
              2. Evidence ✓
            </span>
            <ChevronRight className="w-4 h-4 text-light-outline" aria-hidden="true" />
            <span className="px-3 py-1.5 rounded-lg bg-light-primary text-light-on-primary">
              3. Preview
            </span>
            <ChevronRight className="w-4 h-4 text-light-outline" aria-hidden="true" />
            <span
              className={`px-3 py-1.5 rounded-lg ${
                queueState === 'approved'
                  ? 'bg-risk-safe text-on-risk-safe'
                  : queueState === 'rejected'
                  ? 'bg-risk-severe text-on-risk-severe'
                  : 'bg-light-surface-container dark:bg-dark-surface-container'
              }`}
            >
              4. {queueState === 'approved' ? 'Approved' : queueState === 'rejected' ? 'Rejected' : 'Approve'}
            </span>
          </div>

          <div className="bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Rain warning • Ward 4 (+3 h)
              </p>
              <p className="font-mono text-label-sm tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {queueState === 'approved'
                  ? 'Approved for 1,420 recipients (Simulated) • Demo'
                  : queueState === 'rejected'
                  ? 'Draft returned for coordinator review • Demo'
                  : '1,420 recipients • Evidence: 2 river gauges + 1 citizen report'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setQueueState('approved')}
                className="min-h-[44px] px-5 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => setQueueState('pending')}
                className="min-h-[44px] px-4 py-2 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-label text-label-md cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setQueueState('rejected')}
                className="inline-flex items-center gap-1 min-h-[44px] px-4 py-2 rounded-full bg-light-surface dark:bg-dark-surface border border-risk-severe text-risk-severe font-label text-label-md cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Reject</span>
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
