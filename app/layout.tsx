import './globals.css';
import { ReactNode } from 'react';
import { SessionProviderWrapper } from './session-provider';

export const metadata = { title: 'Client Management System' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SessionProviderWrapper>{children}</SessionProviderWrapper>
      </body>
    </html>
  );
}
