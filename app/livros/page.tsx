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
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2C45A]/50 bg-[#F2C45A]/15 px-3.5 py-1 text-xs font-bold text-[#F2C45A]">
          <Sparkles className="h-3.5 w-3.5 text-[#F2C45A]" aria-hidden="true" />
          Editora Afetiva ElisArte
        </span>
        <h1 className="font-serif text-3xl font-bold text-white sm:text-5xl">
          Livros Infantis Personalizados com olhar pedagógico
        </h1>
        <p className="text-base leading-relaxed text-[#EBDCFA]">
          Começando pela nossa linha inaugural{' '}
          <strong className="text-[#F2C45A]">&ldquo;Meu Melhor Amigo Pet&rdquo;</strong>: cada livro
          incentiva o prazer pela leitura, a autoestima e o respeito pelos animais, com ilustrações
          em aquarela, dedicatória da família e páginas exclusivas para colorir.
        </p>
      </div>

      <InteractiveBookPreview />

      {/* Packs ilustrados */}
      <div className="space-y-6">
        <div className="max-w-2xl">
          <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
            Packs de Livros Ilustrados
          </h2>
          <p className="mt-1 text-sm text-[#E4D3F5]">
            Escolha o pack ideal, envie os detalhes no formulário e acompanhe tudo pelo WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {BOOK_PACKS.map((pack) => (
            <div
              key={pack.id}
              className={`flex flex-col overflow-hidden rounded-3xl border bg-[#3A1D5C]/90 ${
                pack.highlight ? 'border-2 border-[#F2C45A] shadow-xl' : 'border-white/20 shadow-md'
              }`}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#2E144B]">
                <Image
                  src={pack.image}
                  alt={pack.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full border border-[#F2C45A]/65 bg-[#3B1C5C]/92 px-3 py-1 text-xs font-bold text-[#F2C45A]">
                  {pack.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl font-bold text-white">{pack.title}</h3>
                    <p className="font-serif text-2xl font-bold text-[#F2C45A]">
                      {pack.priceLabel}
                    </p>
                  </div>
                  <p className="text-sm text-[#EFE3FA]">{pack.subtitle}</p>
                  <p className="text-xs font-semibold text-[#FF8EC4]">{pack.deliveryLabel}</p>

                  <ul className="space-y-2 border-t border-white/15 pt-3 text-sm text-[#EFE3FA]">
                    {pack.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C45A]"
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
                      ? 'bg-[#E12D7A] text-white hover:bg-[#C21F65]'
                      : 'border border-[#F2C45A]/70 bg-white/10 text-white hover:border-[#E12D7A] hover:bg-[#E12D7A]'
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
