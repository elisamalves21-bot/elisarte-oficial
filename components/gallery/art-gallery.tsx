'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { GALLERY_PIECES, type GalleryPiece } from '@/lib/catalog';

const CATEGORIES = [
  'Todos',
  'Bonecas de Pano',
  'Feltro',
  'Cenografia',
  'Pintura Artística',
] as const;

export function ArtGallery() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('Todos');
  const [activeIndex, setActiveIndex] = useState(0);

  const items: GalleryPiece[] = useMemo(() => {
    if (selectedCategory === 'Todos') return GALLERY_PIECES;
    return GALLERY_PIECES.filter((piece) => piece.category === selectedCategory);
  }, [selectedCategory]);

  const safeIndex = activeIndex < items.length ? activeIndex : 0;
  const activePiece = items[safeIndex] ?? GALLERY_PIECES[0];

  function handleSelectCategory(cat: (typeof CATEGORIES)[number]) {
    setSelectedCategory(cat);
    setActiveIndex(0);
  }

  return (
    <div className="space-y-8">
      {/* Filtros */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => handleSelectCategory(category)}
              className={`min-h-[40px] cursor-pointer rounded-full border px-4 text-xs font-semibold transition-colors ${
                active
                  ? 'border-[#D62872] bg-[#D62872] text-white'
                  : 'border-[#E2D1F0] bg-white text-[#4A355C] hover:border-[#D62872]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Carrossel destaque com marca d'água e logotipo ElisArte */}
      <div className="overflow-hidden rounded-3xl border border-[#E2D1F0] bg-white shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#220E33] lg:aspect-[16/11]">
            <Image
              src={activePiece.image}
              alt={`${activePiece.title} — ${activePiece.category} ElisArte`}
              fill
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="object-cover"
            />

            {/* Marca d'água sutil ElisArte */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <span className="-rotate-12 select-none font-serif text-3xl font-bold tracking-widest text-white/20 uppercase sm:text-5xl">
                ElisArte
              </span>
            </div>

            {/* Selo do logotipo no canto inferior direito */}
            <div className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 shadow-sm backdrop-blur-xs">
              <div className="relative h-6 w-6">
                <Image
                  src="/images/logo-elisarte.svg"
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-serif text-xs font-bold text-[#220E33]">ElisArte</span>
            </div>

            {/* Setas */}
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1))
              }
              aria-label="Foto anterior"
              className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#220E33] shadow-md transition-colors hover:bg-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
              aria-label="Próxima foto"
              className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#220E33] shadow-md transition-colors hover:bg-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col justify-between gap-5 p-6 sm:p-8">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF7E0] px-3 py-1 text-xs font-semibold text-[#765B8A]">
                <Sparkles className="h-3.5 w-3.5 text-[#F2C45A]" aria-hidden="true" />
                {activePiece.category} • {safeIndex + 1}/{items.length}
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#220E33]">{activePiece.title}</h2>
              <p className="text-sm leading-relaxed text-[#4A355C]">{activePiece.description}</p>
            </div>

            <Link
              href="/encomendar?produto=boneca_personalizada"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#D62872] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#B31D5D]"
            >
              Encomendar peça personalizada
            </Link>
          </div>
        </div>
      </div>

      {/* Miniaturas clicáveis */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {items.map((piece, idx) => {
          const isCurrent = idx === safeIndex;
          return (
            <button
              key={piece.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group overflow-hidden rounded-2xl border-2 bg-white text-left transition-all cursor-pointer ${
                isCurrent
                  ? 'border-[#D62872] shadow-md'
                  : 'border-[#E2D1F0] hover:border-[#F2C45A]'
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3E8FF]">
                <Image
                  src={piece.image}
                  alt={piece.title}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-2.5">
                <p className="truncate text-xs font-bold text-[#220E33]">{piece.title}</p>
                <p className="truncate text-[11px] text-[#765B8A]">{piece.category}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
