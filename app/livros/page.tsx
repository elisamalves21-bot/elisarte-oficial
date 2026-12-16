import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, Sparkles } from 'lucide-react';
import { InteractiveBookPreview } from '@/components/books/interactive-book-preview';
import { BOOK_PRICING_TIERS } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Livros Infantis Personalizados | ElisArte',
  description:
    'Crie um livro infantil personalizado com o nome da criança e seu melhor amigo pet, escrito com olhar pedagógico pela ElisArte.',
};

export default function BooksPage() {
  return (
    <section className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-3xl space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF3E4] px-3.5 py-1 text-xs font-semibold text-[#847067]">
          <Sparkles className="h-3.5 w-3.5 text-[#D4A359]" aria-hidden="true" />
          Editora Afetiva ElisArte
        </span>
        <h1 className="font-serif text-3xl font-bold text-[#2F2420] sm:text-5xl">
          Livros Infantis Personalizados com olhar pedagógico
        </h1>
        <p className="text-base leading-relaxed text-[#5A4942]">
          Começando pela nossa linha inaugural <strong>&ldquo;Meu Melhor Amigo Pet&rdquo;</strong>:
          cada livro incentiva o prazer pela leitura, a autoestima e o respeito pelos animais, com
          o nome, a dedicação da família e páginas exclusivas para colorir.
        </p>
      </div>

      <InteractiveBookPreview />

      {/* Formatos e valores */}
      <div className="space-y-6">
        <div className="max-w-2xl">
          <h2 className="font-serif text-2xl font-bold text-[#2F2420] sm:text-3xl">
            Escolha o formato ideal para presentear
          </h2>
          <p className="mt-1 text-sm text-[#847067]">
            Você envia os detalhes pelo formulário do site e acompanhamos tudo com carinho pelo
            WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {BOOK_PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-3xl border p-6 ${
                tier.highlight
                  ? 'border-2 border-[#C86D51] bg-white shadow-lg'
                  : 'border-[#E9D9CC] bg-white shadow-xs'
              }`}
            >
              <div className="space-y-4">
                <span className="inline-block rounded-full bg-[#F4DDD5] px-3 py-1 text-xs font-bold text-[#AE573D]">
                  {tier.badge}
                </span>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#2F2420]">{tier.title}</h3>
                  <p className="mt-2 font-serif text-2xl font-bold text-[#C86D51]">
                    {tier.priceLabel}
                  </p>
                  <p className="text-xs text-[#847067]">{tier.deliveryLabel}</p>
                </div>

                <ul className="space-y-2.5 border-t border-[#E9D9CC] pt-4 text-sm text-[#5A4942]">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5E7E6C]" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/encomendar?produto=${tier.productType}&formato=${tier.formatType}`}
                className={`mt-6 inline-flex min-h-[46px] items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors ${
                  tier.highlight
                    ? 'bg-[#C86D51] text-white hover:bg-[#AE573D]'
                    : 'border border-[#C86D51] text-[#C86D51] hover:bg-[#C86D51] hover:text-white'
                }`}
              >
                Encomendar agora
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
