import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookHeart,
  Check,
  Cloud,
  GraduationCap,
  Heart,
  Palette,
  Sparkles,
} from 'lucide-react';
import { BOOK_EXAMPLES_SHOWCASE, BOOK_PACKS, FEATURED_SAMPLE_BOOKS } from '@/lib/catalog';

export default function HomePage() {
  return (
    <div>
      {/* Hero Leve em Lilás Clarinho Quase Branco — "Era uma vez..." */}
      <section className="relative overflow-hidden py-10 sm:py-16">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#E9D5FF]/55 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#FCE4F0]/65 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5D7F4] bg-white px-4 py-1.5 text-xs font-bold tracking-wide text-[#7C3AED] shadow-2xs">
              <Cloud className="h-3.5 w-3.5 text-[#D62872]" aria-hidden="true" />
              Era uma vez...
            </div>

            <h1 className="font-serif text-4xl leading-[1.14] font-bold tracking-tight text-[#2D1247] sm:text-5xl">
              Aqui criamos{' '}
              <span className="bg-gradient-to-r from-[#9333EA] via-[#D62872] to-[#9333EA] bg-clip-text text-transparent">
                memórias das suas histórias.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#513B69] sm:text-lg">
              Seja muito bem-vindo à <strong className="text-[#2D1247]">ElisArte</strong>! Imagine o
              seu filho ou filha olhando para as nuvens ao lado do seu melhor amigo pet e
              descobrindo que{' '}
              <strong className="text-[#2D1247]">
                eles são os protagonistas de um livro ilustrado único
              </strong>
              , criado com olhar pedagógico, alma artesanal e muita personalidade.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/livros"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#D62872] px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#B31D5D]"
              >
                <BookHeart className="h-4 w-4" aria-hidden="true" />
                Testar meu livro ao vivo
              </Link>
              <Link
                href="#packs-livros"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#D8C2F0] bg-white px-7 text-sm font-semibold text-[#2D1247] transition-colors hover:border-[#D62872] hover:text-[#D62872]"
              >
                Ver Packs Ilustrados
                <ArrowRight className="h-4 w-4 text-[#D62872]" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-wrap gap-6 border-t border-[#E5D7F4] pt-5 text-xs text-[#7C6596]">
              <div>
                <strong className="block font-serif text-xl text-[#2D1247]">Pedagogia</strong>
                histórias que acolhem e ensinam
              </div>
              <div>
                <strong className="block font-serif text-xl text-[#2D1247]">100% Seu</strong>
                com nome, criança e pet
              </div>
              <div>
                <strong className="block font-serif text-xl text-[#2D1247]">+30 Anos</strong>
                de arte autoral feita à mão
              </div>
            </div>
          </div>

          {/* Vitrine Principal com as Nossas Artes Reais (Aquarela + Stop Motion) */}
          <div className="relative space-y-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-2 border-[#E5D7F4] bg-white shadow-xl">
              <Image
                src="/images/livros/luiza-1-aninho/02-henry-zizu-nuvens.jpg"
                alt="Arte real ElisArte em aquarela: menino deitado na grama ao lado de seu cachorrinho olhando para as nuvens"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4 rounded-full border border-[#E5D7F4] bg-white/95 px-4 py-1.5 font-serif text-sm font-bold text-[#2D1247] shadow-sm backdrop-blur-xs">
                ✨ Era uma vez...
              </div>
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-[#E5D7F4] bg-white/95 px-4 py-3 shadow-md backdrop-blur-xs">
                <p className="font-serif text-sm font-bold text-[#2D1247] sm:text-base">
                  Cada infância merece virar um livro inesquecível
                </p>
                <p className="mt-0.5 text-xs text-[#7C6596]">
                  Criamos no estilo Aquarela Clássica ou Stop Motion (Massinha) a partir das fotos
                  da sua família e do seu pet.
                </p>
              </div>
            </div>

            {/* Miniaturas das nossas artes reais (Stop Motion + Aquarela) */}
            <div className="grid grid-cols-3 gap-3">
              <a
                href="/livros/primeiro-dia-asafe.html"
                className="group relative aspect-square overflow-hidden rounded-2xl border-2 border-[#E5D7F4] bg-white shadow-xs transition-all hover:border-[#D62872]"
              >
                <Image
                  src="/images/livros/asafe-primeiro-dia/01-capa-escolinha.jpg"
                  alt="Arte real Stop Motion ElisArte — O Primeiro Dia de Aula de Asafe"
                  fill
                  sizes="180px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute bottom-1.5 left-1.5 rounded-full bg-white/92 px-2 py-0.5 text-[10px] font-bold text-[#2D1247]">
                  Stop Motion
                </span>
              </a>
              <a
                href="/livros/primeiro-aninho-luiza.html"
                className="group relative aspect-square overflow-hidden rounded-2xl border-2 border-[#E5D7F4] bg-white shadow-xs transition-all hover:border-[#D62872]"
              >
                <Image
                  src="/images/livros/luiza-1-aninho/01-capa-trio.jpg"
                  alt="Arte real Aquarela ElisArte — O Primeiro Aninho da Luiza"
                  fill
                  sizes="180px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute bottom-1.5 left-1.5 rounded-full bg-white/92 px-2 py-0.5 text-[10px] font-bold text-[#2D1247]">
                  Aquarela
                </span>
              </a>
              <a
                href="/livros/primeiro-dia-asafe.html"
                className="group relative aspect-square overflow-hidden rounded-2xl border-2 border-[#E5D7F4] bg-white shadow-xs transition-all hover:border-[#D62872]"
              >
                <Image
                  src="/images/livros/asafe-primeiro-dia/04-parquinho-pietro.jpg"
                  alt="Arte real Stop Motion ElisArte — Brincando no Parquinho"
                  fill
                  sizes="180px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute bottom-1.5 left-1.5 rounded-full bg-white/92 px-2 py-0.5 text-[10px] font-bold text-[#2D1247]">
                  16 páginas
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Exemplos Reais do Trabalho dos Livros */}
      <section className="border-y border-[#E5D7F4] bg-white/75 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE4F0] px-3.5 py-1 text-xs font-bold text-[#B31D5D]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Veja por dentro do livro
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#2D1247] sm:text-4xl">
                Exemplos reais do que criamos para você
              </h2>
              <p className="mt-2 text-base text-[#513B69]">
                Do primeiro &ldquo;Era uma vez&rdquo; até as páginas bônus para colorir: tudo é
                pensado com estética de editora autoral e intenção pedagógica.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 self-start sm:self-auto">
              <a
                href="/livros/primeiro-aninho-luiza.html"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#D62872] px-5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#B31D5D]"
              >
                <BookHeart className="h-3.5 w-3.5" aria-hidden="true" />
                Livro Aquarela (16 págs)
              </a>
              <a
                href="/livros/primeiro-dia-asafe.html"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#7C3AED] bg-white px-5 text-xs font-semibold text-[#7C3AED] transition-colors hover:bg-[#7C3AED] hover:text-white"
              >
                <BookHeart className="h-3.5 w-3.5" aria-hidden="true" />
                Livro Stop Motion (16 págs)
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BOOK_EXAMPLES_SHOWCASE.map((item) => (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#E5D7F4] bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#D62872]/50 hover:shadow-md"
              >
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden ${
                    item.isColoring ? 'bg-white p-2' : 'bg-[#F5EEFC]'
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={item.isColoring ? 'object-contain p-2' : 'object-cover'}
                  />
                  {item.isCover && (
                    <div className="pointer-events-none absolute inset-x-3 top-3 rounded-xl border border-[#E5D7F4] bg-white/92 px-2.5 py-1.5 text-center shadow-xs backdrop-blur-xs">
                      <p className="font-serif text-xs font-bold text-[#2D1247]">
                        Sofia &amp; Pipoca
                      </p>
                      <p className="text-[10px] font-semibold text-[#D62872]">
                        Meu Melhor Amigo Pet
                      </p>
                    </div>
                  )}
                  <span className="absolute bottom-2.5 left-2.5 rounded-full border border-[#E5D7F4] bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-[#2D1247] shadow-2xs">
                    {item.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-1.5 p-5">
                  <h3 className="font-serif text-lg font-bold text-[#2D1247]">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-[#513B69]">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
          {/* 2 Livros Modelos Completos para Folhear */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {FEATURED_SAMPLE_BOOKS.map((book) => (
              <a
                key={book.id}
                href={book.href}
                className="group flex flex-col gap-4 rounded-3xl border border-[#E5D7F4] bg-[#FAF7FE] p-4 shadow-xs transition-all hover:border-[#D62872] hover:bg-white hover:shadow-md sm:flex-row sm:items-center"
              >
                <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-2xl border border-[#E5D7F4] bg-white sm:h-32 sm:w-32">
                  <Image
                    src={book.coverImage}
                    alt={book.title}
                    fill
                    sizes="160px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 space-y-1.5">
                  <span className="inline-block rounded-full bg-[#FCE4F0] px-3 py-0.5 text-[11px] font-bold text-[#B31D5D]">
                    {book.styleBadge}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#2D1247] group-hover:text-[#D62872]">
                    {book.title}
                  </h3>
                  <p className="text-xs text-[#513B69]">{book.subtitle}</p>
                  <p className="text-[11px] text-[#7C6596]">{book.themeNote}</p>
                  <span className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#D62872]">
                    📖 Folhear livro completo agora
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section id="packs-livros" className="scroll-mt-20 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5D7F4] bg-white px-3.5 py-1 text-xs font-bold text-[#D62872]">
              <BookHeart className="h-3.5 w-3.5" aria-hidden="true" />
              Packs de Livros Ilustrados
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#2D1247] sm:text-4xl">
              Escolha o pack ideal para eternizar essa história
            </h2>
            <p className="mt-2 text-base text-[#513B69]">
              Temos opções digitais com entrega rápida, livros físicos para guardar na estante e o
              nosso combo afetivo exclusivo com bonequinha feita à mão.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {BOOK_PACKS.map((pack) => (
              <div
                key={pack.id}
                className={`flex flex-col overflow-hidden rounded-3xl border bg-white shadow-xs transition-shadow hover:shadow-lg ${
                  pack.highlight ? 'border-2 border-[#D62872]' : 'border-[#E5D7F4]'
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
                  <span className="absolute top-3 left-3 rounded-full border border-[#E5D7F4] bg-white/95 px-3 py-1 text-xs font-bold text-[#B31D5D] shadow-xs">
                    {pack.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-2xl font-bold text-[#2D1247]">{pack.title}</h3>
                      <span className="font-serif text-2xl font-bold text-[#D62872]">
                        {pack.priceLabel}
                      </span>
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
                    className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${
                      pack.highlight
                        ? 'bg-[#D62872] text-white hover:bg-[#B31D5D]'
                        : 'border border-[#D62872] bg-white text-[#D62872] hover:bg-[#D62872] hover:text-white'
                    }`}
                  >
                    <Heart className="h-4 w-4" aria-hidden="true" />
                    Escolher este Pack
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nossa História + Vídeo + Link para a Galeria Artesanal */}
      <section className="border-t border-[#E5D7F4] bg-white/75 py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF5DF] px-3.5 py-1 text-xs font-bold text-[#9A6E12]">
              <GraduationCap className="h-3.5 w-3.5 text-[#D49B27]" aria-hidden="true" />
              Pedagogia, Tradição &amp; Personalidade
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#2D1247]">
              Por trás de cada página existe alma, afeto e atitude
            </h2>
            <p className="text-base leading-relaxed text-[#513B69]">
              Sou <strong className="text-[#2D1247]">Elisama Alves</strong>, pedagoga, ilustradora
              e artesã. A <strong className="text-[#2D1247]">ElisArte</strong> nasceu de mais de 30
              anos de tradição familiar criando bonecas de pano, feltro, cenografia e pinturas — e
              hoje une esse universo autoral cheio de personalidade à criação de{' '}
              <strong className="text-[#2D1247]">livros infantis personalizados</strong> que
              eternizam a infância.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/galeria"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D8C2F0] bg-white px-5 text-sm font-semibold text-[#2D1247] transition-colors hover:border-[#D62872] hover:text-[#D62872]"
              >
                <Palette className="h-4 w-4 text-[#D62872]" aria-hidden="true" />
                Ver galeria de bonecas e pinturas
              </Link>
              <Link
                href="/encomendar"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#D62872] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#B31D5D]"
              >
                Personalizar minha história
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#E5D7F4] bg-white shadow-md">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/images/livros/exemplo-combo-carinho.jpg"
              className="aspect-video w-full object-cover"
            >
              <source src="/video/historia-elisarte.mp4" type="video/mp4" />
              Seu navegador não suporta a reprodução de vídeo.
            </video>
            <div className="bg-[#FAF7FE] px-5 py-3 text-xs text-[#7C6596]">
              Uma história sobre afeto, infância e lembranças que atravessam gerações.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
