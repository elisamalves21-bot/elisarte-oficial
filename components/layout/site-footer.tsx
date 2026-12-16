import Image from 'next/image';
import Link from 'next/link';
import { Lock, Mail, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, ELISARTE_EMAIL } from '@/lib/catalog';

export function SiteFooter() {
  const waHref = buildWhatsAppUrl('Olá ElisArte! Vim pelo site oficial e gostaria de conversar.');

  return (
    <footer className="mt-20 border-t border-[#F2C45A]/25 bg-[#14071D] text-[#E6D7F2]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#F2C45A] bg-[#1A0A24] shadow-md">
                <Image
                  src="/images/marca/logo-elisarte-rock-veludo.jpg"
                  alt="Logotipo ElisArte — Bonequinha e Livro"
                  fill
                  sizes="48px"
                  className="scale-[1.12] object-cover"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-bold text-white">ElisArte</p>
                <p className="text-xs font-medium text-[#F2C45A]">
                  Histórias, Pedagogia &amp; Atitude Artesanal
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#D4C0E6]">
              Mais de 30 anos eternizando afetos em bonecas de pano, arte autoral e livros infantis
              personalizados criados com olhar pedagógico e muita personalidade.
            </p>
          </div>

          <div>
            <p className="font-serif text-base font-semibold text-white">Explore o Ateliê</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-[#D4C0E6]">
              <li>
                <Link href="/livros" className="hover:text-[#F2C45A]">
                  Livros Infantis Personalizados
                </Link>
              </li>
              <li>
                <Link href="/galeria" className="hover:text-[#F2C45A]">
                  Galeria de Bonecas e Artesanato
                </Link>
              </li>
              <li>
                <Link href="/encomendar" className="hover:text-[#F2C45A]">
                  Fazer Encomenda Personalizada
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-[#F2C45A] hover:text-white"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Painel da Elisama
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-serif text-base font-semibold text-white">Atendimento</p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[#D4C0E6] hover:text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#F2C45A]" aria-hidden="true" />
              WhatsApp: (11) 97694-7419
            </a>
            <a
              href={`mailto:${ELISARTE_EMAIL}`}
              className="flex items-center gap-2 text-sm text-[#D4C0E6] hover:text-white"
            >
              <Mail className="h-4 w-4 text-[#F2C45A]" aria-hidden="true" />
              {ELISARTE_EMAIL}
            </a>
            <p className="pt-1 text-xs text-[#A88EC0]">
              Atendimento personalizado para todo o Brasil (livros digitais em PDF e peças físicas
              sob encomenda).
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#A88EC0]">
          <span>© {new Date().getFullYear()} ElisArte — Por Elisama Alves</span>
          <span>Feito à mão, com olhar pedagógico e alma rock</span>
        </div>
      </div>
    </footer>
  );
}
