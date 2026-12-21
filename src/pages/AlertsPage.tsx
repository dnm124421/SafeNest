import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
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
    <div>
      {/* Illustrated Landscape Hero Banner */}
      <section className="relative overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant min-h-[180px] flex items-center">
        <img
          src="/images/alerts_action_plan_desktop/embedded_1.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dusk-deep/65" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-page-margin md:px-page-margin-desktop py-gutter-lg md:py-gutter-xl flex items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm md:gap-gutter-md max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-6 md:w-8 h-0.5 bg-white" />
              <span className="font-label text-label-sm uppercase tracking-eyebrow text-white/90">
                ALERTS &amp; ACTION PLAN
              </span>
            </div>
            <h1 className="font-display text-headline-lg-mobile md:text-headline-lg font-extrabold text-white leading-tight tracking-tight">
              What&apos;s happening <span className="font-serif italic font-semibold text-blue-200">near you.</span>
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-white/90">
              Coordinator-checked advisories, your personal action plan, and the live approval queue.
            </p>
          </div>
          <span className="hidden lg:inline-block font-mono text-label-sm uppercase tracking-eyebrow text-white/80">
            WARD 4 • LIVE ALERTS
          </span>
        </div>
      </section>

      {/* Pill Tabs & Check-in */}
      <div className="bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-3 md:py-4 flex flex-wrap items-center justify-between gap-gutter-sm md:gap-gutter-md">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0" role="tablist" aria-label="Alert filter">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`min-h-[44px] px-4 md:px-5 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ${
                filter === 'all'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
              }`}
            >
              All alerts (3)
            </button>
            <button
              type="button"
              onClick={() => setFilter('active')}
              className={`min-h-[44px] px-4 md:px-5 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ${
                filter === 'active'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
              }`}
            >
              Active only
            </button>
            <a
              href="#my-plan"
              className="inline-flex items-center min-h-[44px] px-4 md:px-5 py-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md whitespace-nowrap shrink-0"
            >
              My plan
            </a>
            <a
              href="#coordinator"
              className="inline-flex items-center min-h-[44px] px-4 md:px-5 py-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md whitespace-nowrap shrink-0"
            >
              Coordinator queue
            </a>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {isSpeechSupported() && (
              <button
                type="button"
                onClick={handleReadAloud}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md cursor-pointer"
              >
                <span className="material-symbols-outlined text-label-lg text-light-primary dark:text-dark-primary" aria-hidden="true">
                  {speaking ? 'stop_circle' : 'volume_up'}
                </span>
                <span>{speaking ? t('alerts.stopReading', 'Stop reading') : t('alerts.readAloud', 'Read aloud')}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setMarkedSafe(true)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-risk-safe text-on-risk-safe font-label text-label-md cursor-pointer"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                check_circle
              </span>
              <span>{markedSafe ? 'Marked safe ✓' : t('alerts.iAmSafe', 'I am safe')}</span>
            </button>
            <Link
              to="/sos"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-risk-severe text-on-risk-severe font-label text-label-md"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                sos
              </span>
              <span>{t('alerts.needHelp', 'Need help')}</span>
            </Link>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl md:gap-gutter-2xl">
        {/* 3-Card Row Style Alerts */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg">
          {/* Card 1: Heatwave */}
          <article className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl overflow-hidden flex flex-col shadow-sm">
            <div className="h-36 md:h-40 bg-light-surface-container dark:bg-dark-surface-container relative overflow-hidden">
              <img
                src="/images/alerts_action_plan_desktop/image_1.png"
                alt=""
                className="w-full h-full object-cover object-[50%_60%]"
              />
              <RiskBadge level="high" label="High • Heatwave" className="absolute top-3 left-3" />
              <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-light-surface/90 text-light-on-surface-variant font-mono text-[11px]">
                Illustration • Demo
              </span>
            </div>
            <div className="p-gutter-md md:p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-2">
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Afternoon heat advisory
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-mono-md tabular-nums px-2.5 py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface">
                    Ward 4
                  </span>
                  <span className="font-mono text-mono-md tabular-nums px-2.5 py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface">
                    10:30
                  </span>
                </div>
                <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Approved by Meera K. • Demo
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  3 steps in plan
                </span>
                <a
                  href="#my-plan"
                  aria-label="Open heatwave actions"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    north_east
                  </span>
                </a>
              </div>
            </div>
          </article>

          {/* Card 2: Evening Rain Watch */}
          <article className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl overflow-hidden flex flex-col shadow-sm">
            <div className="h-36 md:h-40 bg-dusk-deep relative overflow-hidden">
              <img
                src="/images/alerts_action_plan_desktop/image_2.png"
                alt=""
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-dusk-deep/55" aria-hidden="true" />
              <RiskBadge level="caution" label="Caution • Heavy rain" icon="rainy" className="absolute top-3 left-3" />
              <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-dusk-deep/85 text-white font-mono text-[11px]">
                Night watch • Demo
              </span>
            </div>
            <div className="p-gutter-md md:p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-2">
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Evening rain watch
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-mono-md tabular-nums px-2.5 py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface">
                    Riverbank
                  </span>
                  <span className="font-mono text-mono-md tabular-nums px-2.5 py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface">
                    17:00
                  </span>
                </div>
                <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Approved by R. Deshmukh • Demo
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Check drains
                </span>
                <a
                  href="#my-plan"
                  aria-label="Open rain watch actions"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    north_east
                  </span>
                </a>
              </div>
            </div>
          </article>

          {/* Card 3: Empty-State Calm Preview */}
          {filter === 'all' && (
            <article className="bg-light-surface dark:bg-dark-surface border border-dashed border-light-outline dark:border-dark-outline rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm">
              <div className="h-36 md:h-40 bg-light-surface-container dark:bg-dark-surface-container relative flex items-center justify-center p-4">
                <img
                  src="/images/alerts_action_plan_desktop/embedded_2.png"
                  alt="Calm neighbourhood with no active alerts"
                  className="h-full w-auto object-contain"
                />
                <RiskBadge level="safe" label="Safe • Calm preview" icon="verified" className="absolute top-3 left-3" />
              </div>
              <div className="p-gutter-md md:p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-2">
                  <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    No active alerts.
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    When no hazard is active in Ward 4, this space shows the calm-day check and last verified sensor time.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <span className="font-mono text-mono-md tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Last check 10:30
                  </span>
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-risk-safe">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      check
                    </span>
                  </span>
                </div>
              </div>
            </article>
          )}
        </section>

        {/* Other Monitored Hazards Strip */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg">
          <div className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-4 flex items-center gap-4">
            <img
              src="/images/alerts_action_plan_desktop/image_3.png"
              alt=""
              className="w-20 h-20 rounded-xl object-cover shrink-0"
            />
            <div className="flex flex-col gap-1">
              <RiskBadge level="safe" label="Safe • Air quality" icon="air" className="self-start" />
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                AQI 64 — Moderate
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No mask advisory needed today • Demo
              </p>
            </div>
          </div>
          <div className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-4 flex items-center gap-4">
            <img
              src="/images/alerts_action_plan_desktop/image_4.png"
              alt=""
              className="w-20 h-20 rounded-xl object-cover shrink-0"
            />
            <div className="flex flex-col gap-1">
              <RiskBadge level="safe" label="Safe • Reservoir" icon="water_drop" className="self-start" />
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Ward 4 supply normal
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Evening tanker schedule unchanged • Demo
              </p>
            </div>
          </div>
        </section>

        {/* My Plan Process Strip with Progress Ring */}
        <section
          id="my-plan"
          className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-lg shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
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
                    className="transition-all duration-card-expand"
                  />
                </svg>
                <span className="absolute font-mono text-mono-md font-bold tabular-nums text-light-primary dark:text-dark-primary">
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
          </div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2">
            {steps.map((step, idx) => (
              <React.Fragment key={step.id}>
                <label className="flex-1 flex items-center gap-3 bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-4 min-h-[60px] cursor-pointer">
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
                {idx < steps.length - 1 && (
                  <span
                    className="hidden lg:inline-block material-symbols-outlined text-light-primary dark:text-dark-primary"
                    aria-hidden="true"
                  >
                    chevron_right
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* Coordinator View Pipeline Strip */}
        <section
          id="coordinator"
          className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-md md:p-gutter-xl flex flex-col gap-gutter-lg shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-4">
              <img
                src="/images/alerts_action_plan_desktop/image_5.png"
                alt="Coordinator reviewing and approving an alert"
                className="w-14 h-14 md:w-16 md:h-16 rounded-2xl object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
              />
              <EyebrowHeading
                eyebrow="COORDINATOR VIEW"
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
            <span className="font-label text-label-md px-4 py-1.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Mass SMS: Simulated
            </span>
          </div>

          <div className="grid grid-cols-2 md:flex md:flex-row items-stretch md:items-center gap-2 text-center">
            <div className="flex-1 bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-3 md:p-4">
              <span className="material-symbols-outlined text-title-lg text-risk-safe" aria-hidden="true">
                check_circle
              </span>
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mt-1">Draft</p>
            </div>
            <span className="hidden md:inline-block material-symbols-outlined text-light-outline" aria-hidden="true">
              chevron_right
            </span>
            <div className="flex-1 bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-3 md:p-4">
              <span className="material-symbols-outlined text-title-lg text-risk-safe" aria-hidden="true">
                check_circle
              </span>
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mt-1">Evidence</p>
            </div>
            <span className="hidden md:inline-block material-symbols-outlined text-light-outline" aria-hidden="true">
              chevron_right
            </span>
            <div className="flex-1 bg-light-primary dark:bg-dark-primary rounded-xl p-3 md:p-4">
              <span className="material-symbols-outlined text-title-lg text-light-on-primary dark:text-dark-on-primary" aria-hidden="true">
                preview
              </span>
              <p className="font-title text-title-md text-light-on-primary dark:text-dark-on-primary mt-1">Preview</p>
            </div>
            <span className="hidden md:inline-block material-symbols-outlined text-light-outline" aria-hidden="true">
              chevron_right
            </span>
            <div
              className={`flex-1 rounded-xl p-3 md:p-4 border ${
                queueState === 'approved'
                  ? 'bg-risk-safe text-on-risk-safe border-risk-safe'
                  : queueState === 'rejected'
                  ? 'bg-risk-severe text-on-risk-severe border-risk-severe'
                  : 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {queueState === 'approved' ? 'check_circle' : queueState === 'rejected' ? 'cancel' : 'verified_user'}
              </span>
              <p className="font-title text-title-md mt-1">
                {queueState === 'approved' ? 'Approved' : queueState === 'rejected' ? 'Rejected' : 'Approve'}
              </p>
            </div>
          </div>

          <div className="bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
            <div>
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Rain warning • Ward 4 (+3 h)
              </p>
              <p className="font-mono text-mono-md tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {queueState === 'approved'
                  ? 'Approved for 1,420 recipients (Simulated) • Demo'
                  : queueState === 'rejected'
                  ? 'Draft returned for coordinator review • Demo'
                  : '1,420 recipients • Evidence: 2 river gauges + 1 citizen report'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => setQueueState('approved')}
                className="min-h-[48px] px-gutter-lg py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg cursor-pointer"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => setQueueState('pending')}
                className="min-h-[48px] px-gutter-md py-2.5 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-label text-label-lg cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setQueueState('rejected')}
                className="inline-flex items-center gap-1 min-h-[48px] px-gutter-md py-2.5 rounded-full bg-light-surface dark:bg-dark-surface border border-risk-severe text-risk-severe font-label text-label-lg cursor-pointer"
              >
                <span className="material-symbols-outlined text-label-lg text-risk-severe" aria-hidden="true">
                  close
                </span>
                <span>Reject</span>
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
