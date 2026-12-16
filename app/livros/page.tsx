import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Sparkles } from 'lucide-react';
import { InteractiveBookPreview } from '@/components/books/interactive-book-preview';
import { BOOK_PACKS, FEATURED_SAMPLE_BOOKS } from '@/lib/catalog';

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
          Conheça nossos <strong className="text-[#2D1247]">2 modelos oficiais de 16 páginas</strong>{' '}
          em <strong className="text-[#2D1247]">Aquarela Clássica</strong> ou{' '}
          <strong className="text-[#2D1247]">Stop Motion (Massinha)</strong> — com história corrida,
          dedicatória em giz de cera, espaço para foto de lembrança e 2 bônus para colorir!
        </p>
        <div className="grid grid-cols-1 gap-4 pt-3 md:grid-cols-2">
          {FEATURED_SAMPLE_BOOKS.map((book) => (
            <a
              key={book.id}
              href={book.href}
              className="group flex items-center gap-4 rounded-2xl border border-[#E5D7F4] bg-white p-3.5 shadow-xs transition-all hover:border-[#D62872] hover:shadow-md"
            >
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#E5D7F4]">
                <Image
                  src={book.coverImage}
                  alt={book.title}
                  fill
                  sizes="96px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="space-y-1">
                <span className="inline-block rounded-full bg-[#FCE4F0] px-2.5 py-0.5 text-[10.5px] font-bold text-[#B31D5D]">
                  {book.styleBadge}
                </span>
                <h2 className="font-serif text-base font-bold text-[#2D1247] group-hover:text-[#D62872]">
                  {book.title}
                </h2>
                <p className="text-xs text-[#7C6596]">{book.subtitle}</p>
                <span className="inline-block text-xs font-bold text-[#D62872]">
                  📖 Folhear livro completo →
                </span>
              </div>
            </a>
          ))}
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
