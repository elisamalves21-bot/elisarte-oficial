import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Sparkles } from 'lucide-react';
import { InteractiveBookPreview } from '@/components/books/interactive-book-preview';
import { BOOK_PACKS } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Livros Infantis Personalizados & Packs | ElisArte',
  description:
    'Crie um livro infantil personalizado com o nome da criança e seu melhor amigo pet, escrito com olhar pedagógico pela ElisArte.',
};

export default function BooksPage() {
  return (
    <section className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-3xl space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5D7F4] bg-white px-3.5 py-1 text-xs font-bold text-[#7C3AED]">
          <Sparkles className="h-3.5 w-3.5 text-[#D62872]" aria-hidden="true" />
          Editora Afetiva ElisArte
        </span>
        <h1 className="font-serif text-3xl font-bold text-[#2D1247] sm:text-5xl">
          Livros Infantis Personalizados com olhar pedagógico
        </h1>
        <p className="text-base leading-relaxed text-[#513B69]">
          Conheça o nosso modelo oficial de <strong className="text-[#2D1247]">16 páginas</strong>{' '}
          (história corrida, dedicatória lúdica com desenhos infantis, espaço para foto de lembrança
          e 2 bônus para colorir) — feito a partir das fotos reais da sua família e do seu pet!
        </p>
        <div className="pt-2">
          <a
            href="/livros/primeiro-aninho-luiza.html"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#D62872] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#B31D5D]"
          >
            📖 Folhear Livro Modelo Completo — O Primeiro Aninho da Luiza (16 págs)
          </a>
        </div>
      </div>

      <InteractiveBookPreview />

      {/* Packs ilustrados */}
      <div className="space-y-6">
        <div className="max-w-2xl">
          <h2 className="font-serif text-2xl font-bold text-[#2D1247] sm:text-3xl">
            Packs de Livros Ilustrados
          </h2>
          <p className="mt-1 text-sm text-[#7C6596]">
            Escolha o pack ideal, envie os detalhes no formulário e acompanhe tudo pelo WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {BOOK_PACKS.map((pack) => (
            <div
              key={pack.id}
              className={`flex flex-col overflow-hidden rounded-3xl border bg-white ${
                pack.highlight ? 'border-2 border-[#D62872] shadow-md' : 'border-[#E5D7F4] shadow-xs'
              }`}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F5EEFC]">
                <Image
                  src={pack.image}
                  alt={pack.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full border border-[#E5D7F4] bg-white/95 px-3 py-1 text-xs font-bold text-[#B31D5D]">
                  {pack.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl font-bold text-[#2D1247]">{pack.title}</h3>
                    <p className="font-serif text-2xl font-bold text-[#D62872]">
                      {pack.priceLabel}
                    </p>
                  </div>
                  <p className="text-sm text-[#513B69]">{pack.subtitle}</p>
                  <p className="text-xs font-semibold text-[#7C3AED]">{pack.deliveryLabel}</p>

                  <ul className="space-y-2 border-t border-[#E5D7F4] pt-3 text-sm text-[#513B69]">
                    {pack.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#D62872]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/encomendar?produto=${pack.productType}&formato=${pack.formatType}`}
                  className={`mt-2 inline-flex min-h-[46px] items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors ${
                    pack.highlight
                      ? 'bg-[#D62872] text-white hover:bg-[#B31D5D]'
                      : 'border border-[#D62872] bg-white text-[#D62872] hover:bg-[#D62872] hover:text-white'
                  }`}
                >
                  Encomendar este Pack
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
