import React, { useMemo, useState } from 'react';
import { GeoLocation } from '../../hooks/useLocation';
import { buildSosLinks } from '../../utils/sosDispatch';

interface SOSButtonProps {
  location: GeoLocation | null;
  onOpenManualArea: () => void;
  onOpenMedicalId: () => void;
}

/**
 * Prepares an SMS or WhatsApp SOS message with GPS + Plus Code + Medical ID.
 * SAFETY EXCEPTION: Instant visibility, zero animation.
 * Always tells the user they still need to press Send in their messaging app.
 */
export function SOSButton({ location, onOpenManualArea, onOpenMedicalId }: SOSButtonProps) {
  const [copied, setCopied] = useState(false);
  const [openedChannel, setOpenedChannel] = useState<'sms' | 'wa' | null>(null);

  const bundle = useMemo(() => buildSosLinks(location), [location]);

  const handleCopy = async () => {
    if (!bundle?.body) return;
    try {
      await navigator.clipboard.writeText(bundle.body);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            Send SOS message with location
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Prepares an SMS or WhatsApp message with your coordinates, Plus Code, and Medical ID.{' '}
            <strong>You still need to press Send</strong> in your messaging app.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenMedicalId}
          className="min-h-[44px] px-4 py-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-primary dark:text-dark-primary cursor-pointer"
        >
          Medical ID &amp; Contacts
        </button>
      </div>

      {!bundle ? (
        <div className="bg-risk-caution-container text-on-risk-caution-container rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-body text-body-md">
            Waiting for GPS location (or permission denied). Set your area manually to prepare an SOS message.
          </p>
          <button
            type="button"
            onClick={onOpenManualArea}
            className="min-h-[44px] px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
          >
            Set area manually
          </button>
        </div>
      ) : (
        <>
          <div className="bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-3 font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface whitespace-pre-wrap">
            {bundle.body}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={bundle.groupSmsHref}
              onClick={() => setOpenedChannel('sms')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-full bg-risk-severe text-on-risk-severe font-label text-label-md"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                sms
              </span>
              <span>Open SMS app</span>
            </a>

            <a
              href={bundle.primaryWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpenedChannel('wa')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-full bg-risk-safe text-on-risk-safe font-label text-label-md"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>Open WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {copied ? 'check' : 'content_copy'}
              </span>
              <span>{copied ? 'Copied' : 'Copy text'}</span>
            </button>
          </div>

          {openedChannel && (
            <p role="status" className="font-label text-label-md text-light-primary dark:text-dark-primary">
              {openedChannel === 'sms' ? 'SMS' : 'WhatsApp'} opened with your message pre-filled — remember to press Send.
            </p>
          )}
        </>
      )}
    </div>
  );
}
