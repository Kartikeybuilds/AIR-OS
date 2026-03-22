import React, { createContext, useContext, useState } from 'react';
import en from '../locales/en';
import hinglish from '../locales/hinglish';
import hi from '../locales/hi';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');
  
  let t = en;
  if (lang === 'hinglish') t = hinglish;
  if (lang === 'hi') t = hi;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
