import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site-header';
import { ThemeScript } from '@/components/theme-script';
import './globals.css';

export const metadata: Metadata = {
  title: 'hyeonZIP',
  description: 'hyeonZIP 의 개인 블로그 & 포트폴리오',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-theme 은 ThemeScript 가 hydration 전에 덮어쓴다.
    <html lang="ko" data-theme="dark" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <div className="site-shell">
          <SiteHeader />
          <main className="site-main">{children}</main>
          <footer className="site-footer">© hyeonZIP</footer>
        </div>
      </body>
    </html>
  );
}
