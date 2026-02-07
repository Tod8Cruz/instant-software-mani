import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { LanguageProvider } from '@/components/providers/LanguageProvider';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { KakaoButton } from '@/components/shared/KakaoButton';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MANI LABORATORY - Photo Frame Editor',
  description: 'Create custom photo frames with professional editing tools',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <ThemeProvider>
          <LanguageProvider>
            <LanguageSwitcher />
            <ThemeToggle />
            {children}
            <KakaoButton />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
