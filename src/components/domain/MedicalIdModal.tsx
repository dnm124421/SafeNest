import React, { useEffect, useState } from 'react';
import {
  clearMedicalId,
  EMPTY_MEDICAL_ID,
  getMedicalId,
  MedicalIdData,
  saveMedicalId,
} from '../../utils/medicalId';

const BLOOD_TYPES = ['O+', 'O−', 'A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'Unknown'];

interface MedicalIdModalProps {
  open: boolean;
  onClose: () => void;
  onSaved?: () => void;
}

/**
 * Local-only Medical ID modal (adapted from RoadSOS, MIT License).
 * Stored only on device; includes explicit Delete button.
 */
export function MedicalIdModal({ open, onClose, onSaved }: MedicalIdModalProps) {
  const [form, setForm] = useState<MedicalIdData>(EMPTY_MEDICAL_ID);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(getMedicalId());
      setSavedNotice(false);
    }
  }, [open]);

  if (!open) return null;

  const update = <K extends keyof MedicalIdData>(key: K, val: MedicalIdData[K]) => {
    setForm((prev) => ({ ...prev, [key]: val }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveMedicalId(form);
    setSavedNotice(true);
    onSaved?.();
  };

  const handleDelete = () => {
    clearMedicalId();
    setForm({ ...EMPTY_MEDICAL_ID });
    setSavedNotice(false);
    onSaved?.();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="medical-id-title"
      className="fixed inset-0 z-50 bg-dusk-deep/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md shadow-2xl my-auto max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                lock
              </span>
              <span>Stored only on this device</span>
            </span>
            <h2 id="medical-id-title" className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface mt-1">
              Emergency Medical ID
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Medical ID"
            className="w-10 h-10 rounded-full bg-light-surface-container dark:bg-dark-surface-container inline-flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSave} className="flex flex-col gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Full name
              </span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                placeholder="e.g. Asha Kulkarni"
                className="min-h-[44px] px-3 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Age
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={form.age}
                onChange={(e) => update('age', e.target.value)}
                placeholder="e.g. 64"
                className="min-h-[44px] px-3 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
              />
            </label>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Blood group
            </span>
            <div className="flex flex-wrap gap-1.5">
              {BLOOD_TYPES.map((bt) => (
                <button
                  key={bt}
                  type="button"
                  onClick={() => update('bloodType', bt)}
                  className={`min-h-[40px] px-3 rounded-full font-mono text-label-sm cursor-pointer ${
                    form.bloodType === bt
                      ? 'bg-risk-severe text-on-risk-severe font-bold'
                      : 'bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {bt}
                </button>
              ))}
            </div>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Allergies
            </span>
            <input
              type="text"
              value={form.allergies}
              onChange={(e) => update('allergies', e.target.value)}
              placeholder="e.g. Penicillin, peanuts"
              className="min-h-[44px] px-3 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Medical conditions &amp; medicines
            </span>
            <input
              type="text"
              value={form.conditions}
              onChange={(e) => update('conditions', e.target.value)}
              placeholder="e.g. Asthma, insulin"
              className="min-h-[44px] px-3 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Emergency contact name
              </span>
              <input
                type="text"
                value={form.primaryContactName}
                onChange={(e) => update('primaryContactName', e.target.value)}
                placeholder="e.g. Rohan"
                className="min-h-[44px] px-3 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Emergency contact phone
              </span>
              <input
                type="tel"
                value={form.primaryContactPhone}
                onChange={(e) => update('primaryContactPhone', e.target.value)}
                placeholder="+91 98XXXXXXXX"
                className="min-h-[44px] px-3 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
              />
            </label>
          </div>

          {savedNotice && (
            <p role="status" className="font-label text-label-md text-risk-safe">
              Saved on this device only.
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={handleDelete}
              className="min-h-[48px] px-4 py-2 rounded-full border border-risk-severe text-risk-severe font-label text-label-md cursor-pointer"
            >
              Delete Medical ID
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[48px] px-4 py-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container font-label text-label-md text-light-on-surface dark:text-dark-on-surface cursor-pointer"
              >
                Close
              </button>
              <button
                type="submit"
                className="min-h-[48px] px-6 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
              >
                Save on device
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
