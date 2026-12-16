'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/catalog';

const NAV_LINKS = [
  { href: '/', label: 'Início' },
  { href: '/livros', label: 'Livros Personalizados' },
  { href: '/galeria', label: 'Galeria' },
  { href: '/encomendar', label: 'Encomendar' },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const waHref = buildWhatsAppUrl(
    'Olá ElisArte! Gostaria de saber mais sobre os livros infantis personalizados e bonecas artesanais.'
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5D7F4] bg-[#FAF7FE]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[78px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#D49B27]/80 bg-[#2A103D] shadow-sm">
            <Image
              src="/images/marca/logo-elisarte-rock-veludo.jpg"
              alt="Logotipo ElisArte — Bonequinha e Livro"
              fill
              sizes="48px"
              className="scale-[1.12] object-cover"
              priority
            />
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-xl font-bold tracking-tight text-[#2D1247]">
              ElisArte
            </span>
            <span className="block text-[11px] font-bold tracking-wider text-[#9333EA] uppercase">
              Histórias &amp; Ateliê Afetivo
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-colors ${
                  active ? 'text-[#D62872]' : 'text-[#513B69] hover:text-[#D62872]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#D8C2F0] bg-white px-4 text-xs font-semibold text-[#2D1247] transition-colors hover:border-[#D62872] hover:text-[#D62872]"
          >
            <MessageCircle className="h-4 w-4 text-[#D62872]" aria-hidden="true" />
            WhatsApp
          </a>
          <Link
            href="/encomendar"
            className="inline-flex min-h-[42px] items-center rounded-full bg-[#D62872] px-5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#B31D5D]"
          >
            Criar meu livro
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#E5D7F4] bg-white text-[#2D1247] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#E5D7F4] bg-[#FAF7FE] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Menu mobile">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-semibold ${
                    active
                      ? 'bg-[#FCE4F0] text-[#D62872]'
                      : 'text-[#2D1247] hover:bg-[#F1E9FA]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#D62872] px-4 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Falar no WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
