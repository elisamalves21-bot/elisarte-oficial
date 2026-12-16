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
import { BOOK_EXAMPLES_SHOWCASE, BOOK_PACKS } from '@/lib/catalog';

export default function HomePage() {
  return (
    <div>
      {/* Hero Rock-Afetivo — "Era uma vez..." em veludo roxo meia-noite, magenta e dourado */}
      <section className="relative overflow-hidden border-b border-[#F2C45A]/25 bg-gradient-to-br from-[#1A0A24] via-[#2E1045] to-[#4A145E] py-12 text-[#FAF4FF] sm:py-16">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#D62872]/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#9D5CE6]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F2C45A]/55 bg-[#F2C45A]/12 px-4 py-1.5 text-xs font-bold tracking-wide text-[#F2C45A]">
              <Cloud className="h-3.5 w-3.5 text-[#FF6BB0]" aria-hidden="true" />
              Era uma vez...
            </div>

            <h1 className="font-serif text-4xl leading-[1.14] font-bold tracking-tight text-[#FFF7FD] sm:text-5xl">
              Aqui criamos{' '}
              <span className="bg-gradient-to-r from-[#F2C45A] via-[#FF7EB6] to-[#F2C45A] bg-clip-text text-transparent">
                memórias das suas histórias.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#E6D5F4] sm:text-lg">
              Seja muito bem-vindo à <strong className="text-white">ElisArte</strong>! Imagine o seu
              filho ou filha olhando para as nuvens ao lado do seu melhor amigo pet e descobrindo
              que{' '}
              <strong className="text-[#F2C45A]">
                eles são os protagonistas de um livro ilustrado único
              </strong>
              , criado com olhar pedagógico, alma artesanal e muita personalidade.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/livros"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#D62872] px-7 text-sm font-semibold text-white shadow-lg shadow-[#D62872]/30 transition-colors hover:bg-[#B31D5D]"
              >
                <BookHeart className="h-4 w-4" aria-hidden="true" />
                Testar meu livro ao vivo
              </Link>
              <Link
                href="#packs-livros"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#F2C45A]/60 bg-white/8 px-7 text-sm font-semibold text-[#FFF7FD] transition-colors hover:border-[#F2C45A] hover:bg-white/15"
              >
                Ver Packs Ilustrados
                <ArrowRight className="h-4 w-4 text-[#F2C45A]" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-wrap gap-6 border-t border-white/15 pt-5 text-xs text-[#D3BEE6]">
              <div>
                <strong className="block font-serif text-xl text-[#F2C45A]">Pedagogia</strong>
                histórias que acolhem e ensinam
              </div>
              <div>
                <strong className="block font-serif text-xl text-[#F2C45A]">100% Seu</strong>
                com nome, criança e pet
              </div>
              <div>
                <strong className="block font-serif text-xl text-[#F2C45A]">+30 Anos</strong>
                de arte autoral feita à mão
              </div>
            </div>
          </div>

          {/* Ilustração Principal: "Era uma vez..." (criança deitada sobre seu pet olhando para as nuvens) */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-2 border-[#F2C45A]/65 bg-[#2A103D] shadow-2xl shadow-black/40">
              <Image
                src="/images/livros/hero-era-uma-vez.jpg"
                alt="Ilustração em aquarela de uma criança deitada com carinho sobre seu pet, olhando para nuvens sonhadoras no céu dourado"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
              {/* Selo poético no topo */}
              <div className="absolute top-4 left-4 rounded-full border border-[#F2C45A]/70 bg-[#1A0A24]/90 px-4 py-1.5 font-serif text-sm font-bold text-[#F2C45A] shadow-md backdrop-blur-xs">
                ✨ Era uma vez...
              </div>
              {/* Faixa acolhedora inferior */}
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-[#F2C45A]/40 bg-[#1A0A24]/90 px-4 py-3 shadow-lg backdrop-blur-xs">
                <p className="font-serif text-sm font-bold text-[#FFF7FD] sm:text-base">
                  Cada infância merece virar um livro inesquecível
                </p>
                <p className="mt-0.5 text-xs text-[#E4D3F2]">
                  Personalizamos o texto, a dedicatória e as ilustrações com a carinha da criança e
                  do seu pet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exemplos Reais do Trabalho dos Livros */}
      <section className="border-b border-[#E2D1F0] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE4F0] px-3.5 py-1 text-xs font-bold text-[#B31D5D]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Veja por dentro do livro
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#220E33] sm:text-4xl">
                Exemplos reais do que criamos para você
              </h2>
              <p className="mt-2 text-base text-[#4A355C]">
                Do primeiro &ldquo;Era uma vez&rdquo; até as páginas bônus para colorir: tudo é
                pensado com estética de editora autoral e intenção pedagógica.
              </p>
            </div>
            <Link
              href="/livros"
              className="inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-full border border-[#D62872] px-5 text-xs font-semibold text-[#D62872] transition-colors hover:bg-[#D62872] hover:text-white sm:self-auto"
            >
              Folhear livro interativo
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BOOK_EXAMPLES_SHOWCASE.map((item) => (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#E2D1F0] bg-[#FAF5FF] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#D62872]/50 hover:shadow-md"
              >
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden ${
                    item.isColoring ? 'bg-white p-2' : 'bg-[#F3E8FF]'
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
                    <div className="pointer-events-none absolute inset-x-3 top-3 rounded-xl border border-[#F2C45A]/50 bg-[#1A0A24]/90 px-2.5 py-1.5 text-center shadow-xs backdrop-blur-xs">
                      <p className="font-serif text-xs font-bold text-[#FFF7FD]">
                        Sofia &amp; Pipoca
                      </p>
                      <p className="text-[10px] font-semibold text-[#F2C45A]">
                        Meu Melhor Amigo Pet
                      </p>
                    </div>
                  )}
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#1A0A24]/90 px-2.5 py-0.5 text-[11px] font-bold text-[#F2C45A] shadow-2xs">
                    {item.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-1.5 p-5">
                  <h3 className="font-serif text-lg font-bold text-[#220E33]">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-[#4A355C]">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packs de Livros Ilustrados */}
      <section id="packs-livros" className="scroll-mt-20 bg-[#F3E8FF] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D62872]/25 bg-white px-3.5 py-1 text-xs font-bold text-[#D62872]">
              <BookHeart className="h-3.5 w-3.5" aria-hidden="true" />
              Packs de Livros Ilustrados
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#220E33] sm:text-4xl">
              Escolha o pack ideal para eternizar essa história
            </h2>
            <p className="mt-2 text-base text-[#4A355C]">
              Temos opções digitais com entrega rápida, livros físicos para guardar na estante e o
              nosso combo afetivo exclusivo com bonequinha feita à mão.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {BOOK_PACKS.map((pack) => (
              <div
                key={pack.id}
                className={`flex flex-col overflow-hidden rounded-3xl border bg-white shadow-xs transition-shadow hover:shadow-lg ${
                  pack.highlight ? 'border-2 border-[#D62872]' : 'border-[#E2D1F0]'
                }`}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1A0A24]">
                  <Image
                    src={pack.image}
                    alt={pack.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full border border-[#F2C45A]/60 bg-[#1A0A24]/92 px-3 py-1 text-xs font-bold text-[#F2C45A] shadow-xs">
                    {pack.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-2xl font-bold text-[#220E33]">{pack.title}</h3>
                      <span className="font-serif text-2xl font-bold text-[#D62872]">
                        {pack.priceLabel}
                      </span>
                    </div>
                    <p className="text-sm text-[#4A355C]">{pack.subtitle}</p>
                    <p className="text-xs font-semibold text-[#765B8A]">{pack.deliveryLabel}</p>

                    <ul className="space-y-2 border-t border-[#E2D1F0] pt-3 text-sm text-[#4A355C]">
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
                        : 'border border-[#D62872] text-[#D62872] hover:bg-[#D62872] hover:text-white'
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
      <section className="border-t border-[#E2D1F0] bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1A0A24] px-3.5 py-1 text-xs font-bold text-[#F2C45A]">
              <GraduationCap className="h-3.5 w-3.5 text-[#F2C45A]" aria-hidden="true" />
              Pedagogia, Tradição &amp; Personalidade
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#220E33]">
              Por trás de cada página existe alma, afeto e atitude
            </h2>
            <p className="text-base leading-relaxed text-[#4A355C]">
              Sou <strong className="text-[#220E33]">Elisama Alves</strong>, pedagoga, ilustradora
              e artesã. A <strong className="text-[#220E33]">ElisArte</strong> nasceu de mais de 30
              anos de tradição familiar criando bonecas de pano, feltro, cenografia e pinturas — e
              hoje une esse universo autoral cheio de personalidade à criação de{' '}
              <strong className="text-[#220E33]">livros infantis personalizados</strong> que
              eternizam a infância.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/galeria"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E2D1F0] bg-[#FAF5FF] px-5 text-sm font-semibold text-[#220E33] hover:border-[#D62872] hover:text-[#D62872]"
              >
                <Palette className="h-4 w-4 text-[#D62872]" aria-hidden="true" />
                Ver galeria de bonecas e pinturas
              </Link>
              <Link
                href="/encomendar"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#D62872] px-5 text-sm font-semibold text-white hover:bg-[#B31D5D]"
              >
                Personalizar minha história
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border-2 border-[#F2C45A]/50 bg-[#1A0A24] shadow-xl">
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
            <div className="bg-[#1A0A24] px-5 py-3 text-xs text-[#E4D3F2]">
              Uma história sobre afeto, infância e lembranças que atravessam gerações.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
