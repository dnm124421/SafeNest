import React, { useEffect, useRef, useState } from 'react';
import { EyebrowHeading } from '../components/ui/EyebrowHeading';
import { LocationPrivacyCard } from '../components/domain/LocationPrivacyCard';
import { useLocation } from '../hooks/useLocation';
import { ManualAreaModal } from '../components/domain/ManualAreaModal';
import { SOSButton } from '../components/domain/SOSButton';
import { MedicalIdModal } from '../components/domain/MedicalIdModal';

const PROBLEMS = [
  { id: 'waterlogging', label: 'Waterlogging', icon: 'water' },
  { id: 'tree', label: 'Fallen tree', icon: 'park' },
  { id: 'heat', label: 'Heat illness', icon: 'thermostat' },
  { id: 'nowater', label: 'No water', icon: 'water_drop' },
  { id: 'smoke', label: 'Heavy smoke', icon: 'cloud' },
  { id: 'road', label: 'Blocked road', icon: 'block' },
];

export function ReportSosPage() {
  const { location, source, error: locError } = useLocation();
  const [manualAreaOpen, setManualAreaOpen] = useState(false);
  const [medicalIdOpen, setMedicalIdOpen] = useState(false);
  const [sosState, setSosState] = useState<'ready' | 'holding' | 'sent'>('ready');
  const [countdown, setCountdown] = useState(3);
  const timerRef = useRef<number | null>(null);

  const [selectedProblem, setSelectedProblem] = useState('waterlogging');
  const [note, setNote] = useState('');
  const [reportSent, setReportSent] = useState(false);
  const [neighbours, setNeighbours] = useState(4);
  const [meTooDone, setMeTooDone] = useState(false);

  const clearHold = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => clearHold(), []);

  const startHold = () => {
    if (sosState === 'sent') return;
    clearHold();
    setSosState('holding');
    setCountdown(3);
    let left = 3;
    timerRef.current = window.setInterval(() => {
      left -= 1;
      if (left <= 0) {
        clearHold();
        setSosState('sent');
        setCountdown(0);
      } else {
        setCountdown(left);
      }
    }, 1000);
  };

  const cancelHold = () => {
    clearHold();
    setSosState('ready');
    setCountdown(3);
  };

  return (
    <main className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl md:gap-gutter-2xl">
      {/* Large #B91C1C SOS Panel (SAFETY EXCEPTION: Instant, zero mascot/decoration, zero motion) */}
      <section className="bg-risk-severe text-on-risk-severe rounded-2xl p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center shadow-sm">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md text-center lg:text-left items-center lg:items-start">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-headline-md md:text-headline-lg" aria-hidden="true">
              emergency
            </span>
            <h1 className="font-display text-headline-lg-mobile md:text-headline-lg font-extrabold uppercase text-on-risk-severe">
              EMERGENCY SOS
            </h1>
          </div>
          <p className="font-body text-body-md md:text-body-lg text-on-risk-severe max-w-xl">
            Nothing is sent until you confirm. Hold the button for 3 seconds or call an emergency helpline directly.
          </p>
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-gutter-sm pt-1">
            <button
              type="button"
              onClick={cancelHold}
              className="min-h-[48px] px-gutter-lg py-2.5 rounded-full border-2 border-white text-on-risk-severe font-label text-label-lg cursor-pointer"
            >
              Cancel
            </button>
            <a
              href="tel:112"
              className="inline-flex items-center gap-2 min-h-[48px] px-gutter-lg py-2.5 rounded-full bg-white text-light-on-surface font-label text-label-lg"
            >
              <span className="material-symbols-outlined text-title-md text-risk-severe" aria-hidden="true">
                call
              </span>
              <span>Call 112</span>
            </a>
            <a
              href="sms:112"
              className="inline-flex items-center gap-2 min-h-[48px] px-gutter-lg py-2.5 rounded-full bg-white text-light-on-surface font-label text-label-lg"
            >
              <span className="material-symbols-outlined text-title-md text-risk-severe" aria-hidden="true">
                sms
              </span>
              <span>Send SMS</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center gap-2">
          <button
            type="button"
            onPointerDown={startHold}
            onPointerUp={() => {
              if (sosState === 'holding') cancelHold();
            }}
            onPointerLeave={() => {
              if (sosState === 'holding') cancelHold();
            }}
            className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-white text-light-on-surface shadow-xl flex flex-col items-center justify-center gap-1 cursor-pointer border-4 border-white/80 select-none"
          >
            <span className="material-symbols-outlined text-headline-lg md:text-display-lg-mobile text-risk-severe" aria-hidden="true">
              {sosState === 'sent' ? 'check_circle' : 'touch_app'}
            </span>
            <span className="font-title text-title-lg font-extrabold">
              {sosState === 'holding' ? `Hold ${countdown}s...` : sosState === 'sent' ? 'SOS Sent' : 'Hold 3 sec'}
            </span>
          </button>
          <span className="font-mono text-label-sm text-white/95" role="status">
            {sosState === 'sent'
              ? 'Demo SOS confirmed • Ward 4 responder alerted'
              : sosState === 'holding'
              ? 'Keep holding to confirm...'
              : 'Ready • Confirmation required'}
          </span>
        </div>
      </section>

      {/* SMS / WhatsApp SOS Message Builder + Medical ID */}
      <SOSButton
        location={location}
        onOpenManualArea={() => setManualAreaOpen(true)}
        onOpenMedicalId={() => setMedicalIdOpen(true)}
      />

      {/* Report a Problem (3-Step Process Strip) */}
      <section className="flex flex-col gap-gutter-md md:gap-gutter-lg">
        <EyebrowHeading
          eyebrow="REPORT A PROBLEM"
          title={
            <>
              Spot something{' '}
              <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">
                unsafe?
              </span>
            </>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg">
          {/* Step 1: 6 Icon Tiles */}
          <div className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-mono text-mono-md font-bold">
                01
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Problem type
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {PROBLEMS.map((p) => {
                const active = selectedProblem === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedProblem(p.id)}
                    className={`rounded-xl p-3 flex items-center gap-2 min-h-[56px] cursor-pointer text-left transition-colors duration-state-change ${
                      active
                        ? 'bg-light-primary-container dark:bg-dark-primary-container border-2 border-light-primary dark:border-dark-primary'
                        : 'bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-title-md ${
                        active
                          ? 'text-light-primary dark:text-dark-primary'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                      aria-hidden="true"
                    >
                      {p.icon}
                    </span>
                    <span
                      className={`font-label text-label-md ${
                        active
                          ? 'text-light-primary dark:text-dark-primary font-bold'
                          : 'text-light-on-surface dark:text-dark-on-surface'
                      }`}
                    >
                      {p.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Pin Location */}
          <div className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-mono text-mono-md font-bold">
                  02
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Pin location
                </h3>
              </div>
              <span className="font-label text-label-md text-risk-safe font-semibold">
                {source === 'manual' ? 'Manual area' : location ? 'GPS locked' : 'Location needed'}
              </span>
            </div>
            <LocationPrivacyCard
              img="/images/report_sos_desktop/image_1.png"
              title={
                location
                  ? location.landmark || `${location.lat.toFixed(4)}, ${location.lon.toFixed(4)}`
                  : 'Location not set'
              }
              description={locError || 'Share exact GPS with coordinator only when you tap Send.'}
              checkboxLabel="Share exact GPS with coordinator"
            />
            <button
              type="button"
              onClick={() => setManualAreaOpen(true)}
              className="self-start font-label text-label-md text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
            >
              {location ? 'Change area manually →' : 'Enter area manually →'}
            </button>
          </div>

          {/* Step 3: Note + Send Report + Confirmation */}
          <div className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-mono text-mono-md font-bold">
                03
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Short note
              </h3>
            </div>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Describe what you see (e.g. knee-deep water blocking lane)..."
              aria-label="Report description"
              className="w-full rounded-xl border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-3 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant"
            />
            <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Privacy: Do not photograph faces. Exact reporter location is visible only to coordinators.
            </p>
            <button
              type="button"
              onClick={() => setReportSent(true)}
              className="inline-flex items-center justify-center min-h-[52px] px-gutter-lg py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg w-full cursor-pointer"
            >
              Send report
            </button>

            {reportSent && (
              <div
                role="status"
                className="bg-light-surface-container dark:bg-dark-surface-container border border-risk-safe rounded-xl p-3 flex items-center gap-3"
              >
                <img
                  src="/images/report_sos_desktop/embedded_1.png"
                  alt="Saathi giving thumbs up"
                  className="w-12 h-12 object-contain shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      Report received
                    </p>
                    <span className="px-2 py-0.5 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Demo
                    </span>
                  </div>
                  <p className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Ward 4 coordinator notified.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Bottom Row: Status Timeline + Nearby Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md md:gap-gutter-lg">
        <section className="lg:col-span-7 bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Your last report • Demo
            </h2>
            <span className="font-mono text-mono-md tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
              09:42
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="bg-risk-safe text-on-risk-safe rounded-xl p-2.5 md:p-3">
              <span className="font-label text-label-sm md:text-label-md">Sent</span>
            </div>
            <div className="bg-risk-safe text-on-risk-safe rounded-xl p-2.5 md:p-3">
              <span className="font-label text-label-sm md:text-label-md">Verified</span>
            </div>
            <div className="bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded-xl p-2.5 md:p-3">
              <span className="font-label text-label-sm md:text-label-md">Action taken</span>
            </div>
            <div className="bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant rounded-xl p-2.5 md:p-3">
              <span className="font-label text-label-sm md:text-label-md">Closed</span>
            </div>
          </div>
        </section>

        <section className="lg:col-span-5 bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-md md:p-gutter-lg flex items-center justify-between gap-gutter-md shadow-sm">
          <div>
            <span className="font-label text-label-sm uppercase tracking-eyebrow text-light-primary dark:text-dark-primary">
              NEARBY REPORT
            </span>
            <h2 className="font-title text-title-md md:text-title-lg text-light-on-surface dark:text-dark-on-surface mt-1">
              Blocked drain • Lane 3
            </h2>
            <p className="font-mono text-mono-md tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
              250 m away • {neighbours} neighbours
            </p>
          </div>
          <button
            type="button"
            disabled={meTooDone}
            onClick={() => {
              if (!meTooDone) {
                setNeighbours((n) => n + 1);
                setMeTooDone(true);
              }
            }}
            className={`shrink-0 inline-flex items-center gap-2 min-h-[48px] px-4 md:px-5 py-2.5 rounded-full font-label text-label-md cursor-pointer ${
              meTooDone
                ? 'bg-risk-safe text-on-risk-safe'
                : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
            }`}
          >
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              thumb_up
            </span>
            <span>{meTooDone ? 'Confirmed' : 'I see this too'}</span>
          </button>
        </section>
      </div>

      <ManualAreaModal
        open={manualAreaOpen}
        onClose={() => setManualAreaOpen(false)}
        currentLandmark={location?.landmark}
      />
      <MedicalIdModal open={medicalIdOpen} onClose={() => setMedicalIdOpen(false)} />
    </main>
  );
}
