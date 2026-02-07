'use client';

import { useLanguage } from '../providers/LanguageProvider';
import { Language } from '@/constants/translations';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  return (
    <div className="fixed top-5 left-5 z-[2000] text-[13px] font-bold text-gray-400 whitespace-nowrap">
      <button
        onClick={() => handleLanguageChange('ko')}
        className={`inline-block bg-transparent border-none p-0 cursor-pointer transition-colors mx-0.5 text-[13px] font-bold ${
          language === 'ko'
            ? 'text-[var(--text)] underline'
            : 'text-gray-400 hover:text-[var(--text)]'
        }`}
      >
        KR
      </button>
      <span className="inline-block text-gray-400 text-[13px]"> | </span>
      <button
        onClick={() => handleLanguageChange('en')}
        className={`inline-block bg-transparent border-none p-0 cursor-pointer transition-colors mx-0.5 text-[13px] font-bold ${
          language === 'en'
            ? 'text-[var(--text)] underline'
            : 'text-gray-400 hover:text-[var(--text)]'
        }`}
      >
        EN
      </button>
      <span className="inline-block text-gray-400 text-[13px]"> | </span>
      <button
        onClick={() => handleLanguageChange('ja')}
        className={`inline-block bg-transparent border-none p-0 cursor-pointer transition-colors mx-0.5 text-[13px] font-bold ${
          language === 'ja'
            ? 'text-[var(--text)] underline'
            : 'text-gray-400 hover:text-[var(--text)]'
        }`}
      >
        JP
      </button>
    </div>
  );
}
