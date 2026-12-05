import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { translations } from '../data/translations';

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState('en');
  const [isSwitching, setIsSwitching] = useState(false);
  const timersRef = useRef([]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const toggleLang = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setLang((l) => (l === 'id' ? 'en' : 'id'));
      return;
    }

    setIsSwitching(true);

    const swapTimer = setTimeout(() => {
      setLang((l) => (l === 'id' ? 'en' : 'id'));
      const settleTimer = setTimeout(() => {
        setIsSwitching(false);
      }, 40);
      timersRef.current.push(settleTimer);
    }, 170);

    timersRef.current.push(swapTimer);
  };

  const t = translations[lang];

  return (
    <LangContext.Provider value={{ lang, t, toggleLang, isSwitching }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within a LangProvider');
  return ctx;
}
