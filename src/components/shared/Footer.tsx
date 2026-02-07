'use client';

import { useLanguage } from '../providers/LanguageProvider';

export function Footer() {
  const { t } = useLanguage();

  return (
    <div
      className="footer"
      dangerouslySetInnerHTML={{ __html: t.footer }}
    />
  );
}
