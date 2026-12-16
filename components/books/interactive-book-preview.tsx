'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BookOpen, ChevronLeft, ChevronRight, Heart, PawPrint, Sparkles } from 'lucide-react';
import { BEST_FRIEND_BOOK_PREVIEW, type BookPreviewPage } from '@/lib/catalog';

function PageArt({
  kind,
  childName,
  petName,
}: {
  kind: BookPreviewPage['illustrationKind'];
  childName: string;
  petName: string;
}) {
  return (
    <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#E9D9CC] bg-gradient-to-br from-[#FBF3E4] via-[#FDF8F3] to-[#F4DDD5] p-6 text-center">
      <svg viewBox="0 0 240 150" className="h-36 w-56" aria-hidden="true">
        {kind === 'cover' && (
          <g>
            <circle cx="120" cy="76" r="56" fill="#FFFFFF" stroke="#D4A359" strokeWidth="3" />
            {/* Criança estilizada */}
            <circle cx="96" cy="68" r="18" fill="#F2C6A0" stroke="#2F2420" strokeWidth="2.5" />
            <path d="M78 66 Q96 40 114 66" fill="#5A3928" />
            <circle cx="91" cy="68" r="2" fill="#2F2420" />
            <circle cx="101" cy="68" r="2" fill="#2F2420" />
            <path d="M92 75 Q96 79 100 75" fill="none" stroke="#C86D51" strokeWidth="2" strokeLinecap="round" />
            <path d="M80 110 Q96 86 112 110" fill="#C86D51" stroke="#2F2420" strokeWidth="2.2" />
            {/* Pet fofo ao lado */}
            <ellipse cx="144" cy="96" rx="18" ry="14" fill="#FFFFFF" stroke="#2F2420" strokeWidth="2.5" />
            <circle cx="144" cy="76" r="13" fill="#FFFFFF" stroke="#2F2420" strokeWidth="2.5" />
            <polygon points="133,68 131,55 141,65" fill="#2F2420" />
            <polygon points="147,65 157,55 155,68" fill="#2F2420" />
            <circle cx="140" cy="75" r="2" fill="#2F2420" />
            <circle cx="148" cy="75" r="2" fill="#2F2420" />
            <circle cx="144" cy="79" r="1.8" fill="#C86D51" />
            <text x="118" y="42" fontSize="16" fill="#C86D51">♥</text>
          </g>
        )}

        {kind === 'meeting' && (
          <g>
            <circle cx="188" cy="34" r="18" fill="#D4A359" opacity="0.7" />
            <path d="M24 128 Q120 106 216 128" fill="none" stroke="#5E7E6C" strokeWidth="5" strokeLinecap="round" />
            <circle cx="92" cy="84" r="22" fill="#F4DDD5" stroke="#C86D51" strokeWidth="2.5" />
            <circle cx="148" cy="88" r="19" fill="#FFFFFF" stroke="#2F2420" strokeWidth="2.5" />
            <text x="114" y="62" fontSize="20" fill="#C86D51">✦</text>
          </g>
        )}

        {kind === 'adventure' && (
          <g>
            <path d="M24 124 Q90 88 140 110 T216 94" fill="none" stroke="#D4A359" strokeWidth="4" strokeDasharray="7 7" strokeLinecap="round" />
            <circle cx="64" cy="82" r="14" fill="#5E7E6C" opacity="0.35" />
            <circle cx="176" cy="64" r="18" fill="#C86D51" opacity="0.25" />
            <text x="86" y="72" fontSize="22" fill="#C86D51">🐾</text>
            <text x="136" y="88" fontSize="20" fill="#5E7E6C">🌿</text>
          </g>
        )}

        {kind === 'care' && (
          <g>
            <ellipse cx="120" cy="108" rx="34" ry="12" fill="#5E7E6C" stroke="#2F2420" strokeWidth="2.4" />
            <ellipse cx="120" cy="103" rx="26" ry="7" fill="#A8D5E5" />
            <path d="M120 42 C104 28 84 44 96 64 L120 84 L144 64 C156 44 136 28 120 42 Z" fill="#C86D51" opacity="0.85" />
          </g>
        )}

        {kind === 'bedtime' && (
          <g>
            <rect x="24" y="18" width="192" height="114" rx="20" fill="#2F2420" />
            <circle cx="172" cy="48" r="16" fill="#D4A359" />
            <circle cx="179" cy="44" r="14" fill="#2F2420" />
            <text x="58" y="54" fontSize="14" fill="#FBF3E4">✦</text>
            <text x="92" y="42" fontSize="11" fill="#D4A359">✦</text>
            <text x="128" y="64" fontSize="13" fill="#FBF3E4">✦</text>
            <ellipse cx="110" cy="104" rx="46" ry="18" fill="#F4DDD5" />
          </g>
        )}

        {kind === 'coloring' && (
          <g>
            <rect x="34" y="18" width="172" height="114" rx="14" fill="#FFFFFF" stroke="#2F2420" strokeWidth="2.5" strokeDasharray="6 4" />
            <circle cx="120" cy="74" r="30" fill="none" stroke="#2F2420" strokeWidth="2.5" />
            <polygon points="94,54 90,34 108,48" fill="none" stroke="#2F2420" strokeWidth="2.5" />
            <polygon points="146,54 150,34 132,48" fill="none" stroke="#2F2420" strokeWidth="2.5" />
            <circle cx="110" cy="70" r="3" fill="#2F2420" />
            <circle cx="130" cy="70" r="3" fill="#2F2420" />
            <path d="M113 84 Q120 90 127 84" fill="none" stroke="#2F2420" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}
      </svg>

      <span className="mt-2 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#847067] shadow-2xs">
        Prévia ilustrativa personalizada para {childName} &amp; {petName}
      </span>
    </div>
  );
}

/** Simulador interativo ao vivo do Livro Personalizado "Melhor Amigo Pet". */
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
            Teste ao vivo agora
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[#2F2420] sm:text-3xl">
            Veja o nome da criança dentro da história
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

      {/* Livro aberto */}
      <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#E9D9CC] bg-[#FDF8F3] p-5 md:grid-cols-2 md:p-7">
        <PageArt
          kind={current.illustrationKind}
          childName={safeChild}
          petName={safePet}
        />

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
