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
    <div className="rounded-3xl border border-[#E2D1F0] bg-white p-5 shadow-sm sm:p-8">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE4F0] px-3 py-1 text-xs font-semibold text-[#B31D5D]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Folheie ao vivo agora
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[#220E33] sm:text-3xl">
            Veja o nome da criança dentro do livro ilustrado
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="preview-child" className="block text-xs font-semibold text-[#765B8A]">
              Nome da criança
            </label>
            <input
              id="preview-child"
              type="text"
              maxLength={24}
              value={childName}
              onChange={(e) => setChildName(e.target.value)}
              placeholder="Ex.: Sofia"
              className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E2D1F0] bg-[#FAF5FF] px-3.5 text-sm font-semibold text-[#220E33] focus:border-[#D62872] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="preview-pet" className="block text-xs font-semibold text-[#765B8A]">
              Nome do pet
            </label>
            <input
              id="preview-pet"
              type="text"
              maxLength={24}
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              placeholder="Ex.: Pipoca"
              className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E2D1F0] bg-[#FAF5FF] px-3.5 text-sm font-semibold text-[#220E33] focus:border-[#D62872] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Livro aberto com ilustração real */}
      <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#E2D1F0] bg-[#FAF5FF] p-5 md:grid-cols-2 md:p-7">
        <div
          className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#F2C45A]/45 shadow-md ${
            current.isColoring ? 'bg-white' : 'bg-[#F3E8FF]'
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
            <div className="pointer-events-none absolute inset-x-4 top-4 rounded-2xl border border-[#F2C45A]/50 bg-[#FAF5FF]/92 px-4 py-2.5 text-center shadow-sm backdrop-blur-xs">
              <p className="text-[11px] font-bold tracking-widest text-[#D62872] uppercase">
                Era uma vez...
              </p>
              <p className="mt-0.5 font-serif text-lg leading-tight font-bold text-[#220E33]">
                {safeChild} e as Aventuras com {safePet}
              </p>
            </div>
          )}
          <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#4A355C] shadow-2xs">
            ElisArte • Página {current.pageNumber}
          </span>
        </div>

        <div className="flex h-full flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-[#765B8A]">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-[#D62872]" aria-hidden="true" />
                Página {current.pageNumber} de {BEST_FRIEND_BOOK_PREVIEW.length}
              </span>
              <span className="inline-flex items-center gap-1 text-[#5E7E6C]">
                <PawPrint className="h-3.5 w-3.5" aria-hidden="true" />
                Olhar pedagógico
              </span>
            </div>

            <h3 className="font-serif text-2xl font-bold text-[#220E33]">
              {personalize(current.title)}
            </h3>

            <p className="text-base leading-relaxed text-[#4A355C]">
              &ldquo;{personalize(current.body)}&rdquo;
            </p>

            <div className="rounded-xl border border-[#F2C45A]/35 bg-[#FEF7E0] p-3 text-xs leading-relaxed text-[#4A355C]">
              <strong className="text-[#220E33]">Intenção pedagógica:</strong>{' '}
              {current.pedagogicalNote}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2D1F0] pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setPageIndex((prev) =>
                    prev === 0 ? BEST_FRIEND_BOOK_PREVIEW.length - 1 : prev - 1
                  )
                }
                aria-label="Página anterior"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2D1F0] bg-white text-[#220E33] hover:border-[#D62872]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setPageIndex((prev) => (prev + 1) % BEST_FRIEND_BOOK_PREVIEW.length)
                }
                aria-label="Próxima página"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2D1F0] bg-white text-[#220E33] hover:border-[#D62872]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <Link
              href={`/encomendar?produto=livro_pet&crianca=${encodeURIComponent(safeChild)}&pet=${encodeURIComponent(safePet)}`}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#D62872] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#B31D5D]"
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
