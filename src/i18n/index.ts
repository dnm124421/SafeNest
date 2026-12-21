import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import hi from './hi.json';
import mr from './mr.json';

const savedLang = (() => {
  try {
    const l = localStorage.getItem('safenest_lang');
    if (l === 'en' || l === 'hi' || l === 'mr') return l;
  } catch {
    // ignore
  }
  return 'en';
})();

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
    mr: { translation: mr },
  },
  lng: savedLang,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export function setAppLanguage(lang: 'en' | 'hi' | 'mr') {
  i18n.changeLanguage(lang);
  try {
    localStorage.setItem('safenest_lang', lang);
  } catch {
    // ignore
  }
}

export default i18n;
