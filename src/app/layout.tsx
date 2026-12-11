import type { Metadata } from 'next';
import { Instrument_Serif, Plus_Jakarta_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'zmax — Bespoke Web Architecture & Digital Craft',
  description:
    'Independent web design & engineering studio crafting high-converting digital flagships in 48 hours. Starting at ₹999 with direct WhatsApp lead routing.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakarta.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body className="bg-obsidian text-warm-paper font-sans antialiased selection:bg-vermilion selection:text-white relative overflow-x-hidden">
        {/* Ambient azure & cyan backdrop for light glassmorphism refraction */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-40 -left-24 w-[580px] h-[580px] rounded-full bg-[#0077FF]/14 blur-[130px]" />
          <div className="absolute top-[20%] -right-28 w-[540px] h-[540px] rounded-full bg-[#00B4FF]/16 blur-[140px]" />
          <div className="absolute bottom-[-10%] left-[22%] w-[560px] h-[560px] rounded-full bg-[#6366F1]/10 blur-[140px]" />
        </div>
        {children}
      </body>
    </html>
  );
}
