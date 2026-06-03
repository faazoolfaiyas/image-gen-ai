import type { Metadata } from 'next';
import { Courier_Prime, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AppProvider } from './_lib/AppContext';

const courierPrime = Courier_Prime({
  variable: '--font-courier',
  weight: ['400', '700'],
  subsets: ['latin'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Imagen — AI Image Studio',
  description: 'Generate, edit, and manage AI images with natural language',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${courierPrime.variable} ${jetbrainsMono.variable} h-full`}>
      <body className="h-full antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
