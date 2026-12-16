'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Maximize2, Sparkles, X } from 'lucide-react';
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
  const [lightboxOpen, setLightboxOpen] = useState(false);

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

  function handlePrev() {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % items.length);
  }

  useEffect(() => {
    if (!lightboxOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
      }
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % items.length);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, items.length]);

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
                  ? 'border-[#F2C45A] bg-[#E12D7A] text-white shadow-sm'
                  : 'border-white/20 bg-white/10 text-[#F4E9FF] hover:border-[#F2C45A]/70 hover:bg-white/15'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Carrossel destaque — foto 100% inteira (sem cortes!) + fundo desfocado de estúdio */}
      <div className="overflow-hidden rounded-3xl border border-[#F2C45A]/35 bg-[#3A1D5C]/90 shadow-xl backdrop-blur-xs">
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2D1449] lg:aspect-[16/11]">
            {/* Fundo suave desfocado para preencher as laterais com elegância */}
            <Image
              src={activePiece.image}
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="scale-110 object-cover opacity-35 blur-2xl"
            />

            {/* Foto real em HD encaixada inteira dentro do quadro, sem cortar nenhum detalhe */}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Ampliar foto: ${activePiece.title}`}
              className="group relative z-10 block h-full w-full cursor-zoom-in p-3 sm:p-5"
            >
              <div className="relative h-full w-full">
                <Image
                  src={activePiece.image}
                  alt={`${activePiece.title} — ${activePiece.category} ElisArte`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-contain drop-shadow-xl transition-transform duration-300 group-hover:scale-[1.02]"
                  priority
                />
              </div>
            </button>

            {/* Botão ampliar */}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#F2C45A]/60 bg-[#2A1144]/90 px-3 py-1.5 text-xs font-semibold text-[#F2C45A] shadow-md transition-colors hover:bg-[#E12D7A] hover:text-white cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Ampliar
            </button>

            {/* Selo do novo logotipo ElisArte no canto inferior direito */}
            <div className="pointer-events-none absolute right-3 bottom-3 z-20 flex items-center gap-2 rounded-full border border-[#F2C45A]/60 bg-[#2A1144]/90 px-3 py-1.5 shadow-sm backdrop-blur-xs">
              <div className="relative h-6 w-6 overflow-hidden rounded-full border border-[#F2C45A]">
                <Image
                  src="/images/marca/logo-elisarte-rock-veludo.jpg"
                  alt=""
                  fill
                  sizes="24px"
                  className="scale-[1.12] object-cover"
                />
              </div>
              <span className="font-serif text-xs font-bold text-[#F2C45A]">ElisArte</span>
            </div>

            {/* Setas */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Foto anterior"
              className="absolute top-1/2 left-3 z-20 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F2C45A]/50 bg-[#2A1144]/90 text-[#FFF7FD] shadow-md transition-colors hover:bg-[#E12D7A]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próxima foto"
              className="absolute top-1/2 right-3 z-20 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F2C45A]/50 bg-[#2A1144]/90 text-[#FFF7FD] shadow-md transition-colors hover:bg-[#E12D7A]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col justify-between gap-5 p-6 sm:p-8">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2C45A]/45 bg-[#F2C45A]/15 px-3 py-1 text-xs font-semibold text-[#F2C45A]">
                <Sparkles className="h-3.5 w-3.5 text-[#F2C45A]" aria-hidden="true" />
                {activePiece.category} • {safeIndex + 1}/{items.length}
              </span>
              <h2 className="font-serif text-2xl font-bold text-white">{activePiece.title}</h2>
              <p className="text-sm leading-relaxed text-[#EBDCFA]">{activePiece.description}</p>
              <p className="text-xs text-[#D5BEEB]">
                Toque na foto para abrir em tela cheia e ver cada detalhe de perto.
              </p>
            </div>

            <Link
              href="/encomendar?produto=boneca_personalizada"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#E12D7A] px-5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#C21F65]"
            >
              Encomendar peça personalizada
            </Link>
          </div>
        </div>
      </div>

      {/* Miniaturas clicáveis — TODAS as fotos encaixadas inteirinhas dentro do quadradinho! */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {items.map((piece, idx) => {
          const isCurrent = idx === safeIndex;
          return (
            <button
              key={piece.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group overflow-hidden rounded-2xl border-2 bg-[#3A1D5C]/90 text-left transition-all cursor-pointer ${
                isCurrent
                  ? 'border-[#F2C45A] shadow-lg shadow-[#F2C45A]/20'
                  : 'border-white/15 hover:border-[#F2C45A]/60'
              }`}
            >
              <div className="relative aspect-square w-full overflow-hidden bg-[#2D1449] p-2">
                {/* Fundo desfocado sutil preenchendo o quadradinho */}
                <Image
                  src={piece.image}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="scale-110 object-cover opacity-30 blur-lg"
                />
                {/* Foto inteira centralizada no quadradinho */}
                <div className="relative z-10 h-full w-full">
                  <Image
                    src={piece.image}
                    alt={piece.title}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="p-3">
                <p className="truncate text-xs font-bold text-white">{piece.title}</p>
                <p className="truncate text-[11px] text-[#F2C45A]">{piece.category}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox em tela cheia */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePiece.title}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#19092B]/95 p-4 backdrop-blur-md"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Fechar visualização"
            className="absolute top-4 right-4 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F2C45A]/50 bg-[#3A1D5C] text-white hover:bg-[#E12D7A]"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="relative flex h-[76vh] w-full max-w-4xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Foto anterior"
              className="absolute left-2 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F2C45A]/50 bg-[#3A1D5C]/90 text-white hover:bg-[#E12D7A]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="relative h-full w-full px-14">
              <Image
                src={activePiece.image}
                alt={activePiece.title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Próxima foto"
              className="absolute right-2 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F2C45A]/50 bg-[#3A1D5C]/90 text-white hover:bg-[#E12D7A]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 max-w-xl text-center">
            <p className="font-serif text-lg font-bold text-[#F2C45A]">{activePiece.title}</p>
            <p className="mt-1 text-xs text-[#EBDCFA]">{activePiece.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
