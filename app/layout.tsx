import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-fraunces',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://elisarte-oficial.vercel.app'),
  title: 'ElisArte — Livros Infantis Personalizados & Ateliê Afetivo',
  description:
    'Aqui criamos memórias das suas histórias: livros infantis ilustrados personalizados com olhar pedagógico, bonecas de pano e arte cheia de personalidade.',
  icons: {
    icon: '/images/marca/logo-elisarte-rock-veludo.jpg',
    apple: '/images/marca/logo-elisarte-rock-veludo.jpg',
  },
  openGraph: {
    title: 'ElisArte — Aqui criamos memórias das suas histórias',
    description:
      'Livros infantis ilustrados personalizados, packs especiais e bonecas artesanais feitas à mão com alma e personalidade.',
    images: ['/images/marca/logo-elisarte-rock-veludo.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${plusJakartaSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#FAF5FF] text-[#4A355C] antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
