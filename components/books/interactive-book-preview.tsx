'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, ChevronLeft, ChevronRight, Heart, PawPrint, Sparkles } from 'lucide-react';
import { BEST_FRIEND_BOOK_PREVIEW } from '@/lib/catalog';

/** Simulador interativo ao vivo do Livro Personalizado com ilustrações reais em aquarela. */
export function InteractiveBookPreview() {
  const [childName, setChildName] = useState('Sofia');
  const [petName, setPetName] = useState('Pipoca');
  const [pageIndex, setPageIndex] = useState(0);

  const safeChild = childName.trim() || 'Sofia';
  const safePet = petName.trim() || 'Pipoca';
  const current = BEST_FRIEND_BOOK_PREVIEW[pageIndex];

  function personalize(text: string): string {
    return text.replaceAll('[Nome]', safeChild).replaceAll('[Pet]', safePet);
  }

  return (
    <div className="rounded-3xl border border-[#E9D9CC] bg-white p-5 shadow-sm sm:p-8">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4DDD5] px-3 py-1 text-xs font-semibold text-[#AE573D]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Folheie ao vivo agora
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[#2F2420] sm:text-3xl">
            Veja o nome da criança dentro do livro ilustrado
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="preview-child" className="block text-xs font-semibold text-[#847067]">
              Nome da criança
            </label>
            <input
              id="preview-child"
              type="text"
              maxLength={24}
              value={childName}
              onChange={(e) => setChildName(e.target.value)}
              placeholder="Ex.: Sofia"
              className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E9D9CC] bg-[#FDF8F3] px-3.5 text-sm font-semibold text-[#2F2420] focus:border-[#C86D51] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="preview-pet" className="block text-xs font-semibold text-[#847067]">
              Nome do pet
            </label>
            <input
              id="preview-pet"
              type="text"
              maxLength={24}
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              placeholder="Ex.: Pipoca"
              className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E9D9CC] bg-[#FDF8F3] px-3.5 text-sm font-semibold text-[#2F2420] focus:border-[#C86D51] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Livro aberto com ilustração real */}
      <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#E9D9CC] bg-[#FDF8F3] p-5 md:grid-cols-2 md:p-7">
        <div
          className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#D4A359]/45 shadow-md ${
            current.isColoring ? 'bg-white' : 'bg-[#F7ECE2]'
          }`}
        >
          <Image
            src={current.image}
            alt={current.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 48vw"
            className={current.isColoring ? 'object-contain p-3' : 'object-cover'}
          />
          {current.isCover && (
            <div className="pointer-events-none absolute inset-x-4 top-4 rounded-2xl border border-[#D4A359]/50 bg-[#FDF8F3]/92 px-4 py-2.5 text-center shadow-sm backdrop-blur-xs">
              <p className="text-[11px] font-bold tracking-widest text-[#C86D51] uppercase">
                Era uma vez...
              </p>
              <p className="mt-0.5 font-serif text-lg leading-tight font-bold text-[#2F2420]">
                {safeChild} e as Aventuras com {safePet}
              </p>
            </div>
          )}
          <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#5A4942] shadow-2xs">
            ElisArte • Página {current.pageNumber}
          </span>
        </div>

        <div className="flex h-full flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-[#847067]">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-[#C86D51]" aria-hidden="true" />
                Página {current.pageNumber} de {BEST_FRIEND_BOOK_PREVIEW.length}
              </span>
              <span className="inline-flex items-center gap-1 text-[#5E7E6C]">
                <PawPrint className="h-3.5 w-3.5" aria-hidden="true" />
                Olhar pedagógico
              </span>
            </div>

            <h3 className="font-serif text-2xl font-bold text-[#2F2420]">
              {personalize(current.title)}
            </h3>

            <p className="text-base leading-relaxed text-[#5A4942]">
              &ldquo;{personalize(current.body)}&rdquo;
            </p>

            <div className="rounded-xl border border-[#D4A359]/35 bg-[#FBF3E4] p-3 text-xs leading-relaxed text-[#5A4942]">
              <strong className="text-[#2F2420]">Intenção pedagógica:</strong>{' '}
              {current.pedagogicalNote}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E9D9CC] pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setPageIndex((prev) =>
                    prev === 0 ? BEST_FRIEND_BOOK_PREVIEW.length - 1 : prev - 1
                  )
                }
                aria-label="Página anterior"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E9D9CC] bg-white text-[#2F2420] hover:border-[#C86D51]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setPageIndex((prev) => (prev + 1) % BEST_FRIEND_BOOK_PREVIEW.length)
                }
                aria-label="Próxima página"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E9D9CC] bg-white text-[#2F2420] hover:border-[#C86D51]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <Link
              href={`/encomendar?produto=livro_pet&crianca=${encodeURIComponent(safeChild)}&pet=${encodeURIComponent(safePet)}`}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#C86D51] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#AE573D]"
            >
              <Heart className="h-3.5 w-3.5" aria-hidden="true" />
              Encomendar para {safeChild}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
