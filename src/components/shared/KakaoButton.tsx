'use client';

import { useState } from 'react';
import Image from 'next/image';

export function KakaoButton() {
  const [imgError, setImgError] = useState(false);
  const [fallbackError, setFallbackError] = useState(false);

  const getImageSrc = () => {
    if (!imgError) {
      return 'https://photoicon.pages.dev/kakao.png?v=fixed_real_final';
    }
    if (!fallbackError) {
      return '/kakao.png?v=fixed_v2';
    }
    return 'https://photoicon.pages.dev/logo.png?v=fallback';
  };

  const handleError = () => {
    if (!imgError) {
      setImgError(true);
    } else if (!fallbackError) {
      setFallbackError(true);
    }
  };

  return (
    <a
      href="http://pf.kakao.com/_Yvxaxlj/chat"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-[10000] w-[130px] h-[130px] block transition-transform duration-300 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] hover:scale-[1.15] hover:rotate-[10deg] md:bottom-2.5 md:right-2.5 md:w-[100px] md:h-[100px]"
    >
      <img
        src={getImageSrc()}
        alt="카카오톡 상담"
        onError={handleError}
        className="w-full h-full object-contain pointer-events-none"
        style={{
          filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))',
        }}
      />
    </a>
  );
}
