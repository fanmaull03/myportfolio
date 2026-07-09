import { createContext, useContext, useState } from 'react';
import { translations } from '../data/translations';

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState('id');

  const toggleLang = () => setLang((l) => (l === 'id' ? 'en' : 'id'));

  const t = translations[lang];

  return (
    <LangContext.Provider value={{ lang, t, toggleLang }}>{children}</LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within a LangProvider');
  return ctx;
}
