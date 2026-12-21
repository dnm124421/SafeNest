/**
 * Browser Web Speech Synthesis wrapper (adapted from RoadSOS, MIT License).
 * Free, offline, zero API keys. Supports en-IN, hi-IN, mr-IN.
 */

const LANG_TO_BCP47: Record<string, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  mr: 'mr-IN',
};

export function langToBcp47(code?: string): string {
  if (!code) return 'en-IN';
  const base = code.split('-')[0].toLowerCase();
  return LANG_TO_BCP47[base] || 'en-IN';
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeech(): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
}

export function speakText(text: string, lang = 'en'): Promise<void> {
  return new Promise((resolve) => {
    if (!isSpeechSupported() || !text.trim()) {
      resolve();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = langToBcp47(lang);
    utter.rate = 0.96;
    utter.onend = () => resolve();
    utter.onerror = () => resolve();
    window.speechSynthesis.speak(utter);
  });
}

export function buildAlertsSpeech(steps: { label: string; done: boolean }[]): string {
  const pending = steps.filter((s) => !s.done).map((s) => s.label);
  const parts = [
    'Ward 4 active alerts: High heat advisory until 4 PM, and evening rain watch at 5 PM near the riverbank.',
  ];
  if (pending.length > 0) {
    parts.push(`Your remaining action steps: ${pending.join('. ')}.`);
  } else {
    parts.push('All steps in your personal action plan are complete.');
  }
  return parts.join(' ');
}
