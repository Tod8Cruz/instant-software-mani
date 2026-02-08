'use client';

import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../providers/LanguageProvider';
import { Language } from '@/constants/translations';

const LANGS: { key: Language; label: string }[] = [
  { key: 'ko', label: 'KR' },
  { key: 'en', label: 'EN' },
  { key: 'ja', label: 'JP' },
];

export function UserMenu() {
  const { data: session, status } = useSession();
  const { language, setLanguage, t } = useLanguage();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (status === 'loading') return null;

  if (!session) {
    return (
      <div className="fixed top-5 right-14 z-[2000] flex items-center gap-2">
        <div className="flex items-center gap-0.5">
          {LANGS.map((l) => (
            <button
              key={l.key}
              onClick={() => setLanguage(l.key)}
              className={`bg-transparent border-none p-0 cursor-pointer text-[11px] font-bold transition-colors mx-0.5 ${
                language === l.key
                  ? 'text-[var(--text)] underline'
                  : 'text-gray-400 hover:text-[var(--text)]'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
        <button
          onClick={() => router.push('/login')}
          className="cursor-pointer bg-transparent border border-[var(--text)] rounded-full px-3 py-1 text-xs font-medium text-[var(--text)] hover:bg-[var(--text)] hover:text-[var(--bg)] transition-colors"
        >
          {t.login}
        </button>
      </div>
    );
  }

  return (
    <div className="fixed top-4 right-14 z-[2000]" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer bg-transparent border-none p-0 flex items-center gap-1.5"
      >
        {session.user?.image ? (
          <img
            src={session.user.image}
            alt=""
            className="w-7 h-7 rounded-full border border-gray-200"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-7 h-7 rounded-full bg-gray-300 flex items-center justify-center text-xs font-bold text-white">
            {session.user?.name?.charAt(0) || '?'}
          </div>
        )}
      </button>

      {isOpen && (
        <div className="absolute top-10 right-0 bg-white rounded-lg shadow-lg border border-gray-100 min-w-[160px] py-1 text-sm">
          <div className="px-4 py-2 border-b border-gray-100">
            <p className="font-medium text-gray-900 text-xs truncate">{session.user?.name}</p>
            <p className="text-gray-400 text-[10px] truncate">{session.user?.email}</p>
          </div>
          <a
            href="/mypage"
            className="block px-4 py-2 text-gray-700 hover:bg-gray-50 no-underline"
            onClick={() => setIsOpen(false)}
          >
            {t.mypage}
          </a>
          {session.user?.isAdmin && (
            <a
              href="/admin"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-50 no-underline"
              onClick={() => setIsOpen(false)}
            >
              {t.adminPage || '관리자'}
            </a>
          )}
          <div className="px-4 py-2 border-t border-gray-100 flex items-center gap-1">
            {LANGS.map((l) => (
              <button
                key={l.key}
                onClick={() => setLanguage(l.key)}
                className={`px-2 py-0.5 rounded text-xs font-bold border-none cursor-pointer transition-colors ${
                  language === l.key
                    ? 'bg-gray-800 text-white'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => signOut()}
            className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 border-none bg-transparent cursor-pointer text-sm border-t border-gray-100"
          >
            {t.logout}
          </button>
        </div>
      )}
    </div>
  );
}
