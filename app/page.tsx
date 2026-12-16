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
      {/* Hero Editorial Acolhedor — "Era uma vez..." */}
      <section className="py-10 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A359]/60 bg-[#FBF3E4] px-4 py-1.5 text-xs font-semibold text-[#5A4942]">
              <Cloud className="h-3.5 w-3.5 text-[#C86D51]" aria-hidden="true" />
              Era uma vez...
            </div>

            <h1 className="font-serif text-4xl leading-[1.14] font-bold tracking-tight text-[#2F2420] sm:text-5xl">
              Aqui criamos <span className="text-[#C86D51]">memórias das suas histórias.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#5A4942] sm:text-lg">
              Seja muito bem-vindo à <strong>ElisArte</strong>! Imagine o seu filho ou filha
              olhando para as nuvens ao lado do seu melhor amigo pet e descobrindo que{' '}
              <strong>eles são os protagonistas de um livro ilustrado único</strong>, criado com
              olhar pedagógico e carinho de ateliê.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/livros"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#C86D51] px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#AE573D]"
              >
                <BookHeart className="h-4 w-4" aria-hidden="true" />
                Testar meu livro ao vivo
              </Link>
              <Link
                href="#packs-livros"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#2F2420]/20 bg-white px-7 text-sm font-semibold text-[#2F2420] transition-colors hover:border-[#C86D51] hover:text-[#C86D51]"
              >
                Ver Packs Ilustrados
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-wrap gap-6 border-t border-[#E9D9CC] pt-5 text-xs text-[#847067]">
              <div>
                <strong className="block font-serif text-xl text-[#2F2420]">Pedagogia</strong>
                histórias que acolhem e ensinam
              </div>
              <div>
                <strong className="block font-serif text-xl text-[#2F2420]">100% Seu</strong>
                com nome, criança e pet
              </div>
              <div>
                <strong className="block font-serif text-xl text-[#2F2420]">+30 Anos</strong>
                de amor pelo feito à mão
              </div>
            </div>
          </div>

          {/* Ilustração Principal: "Era uma vez..." (criança deitada sobre seu pet olhando para as nuvens) */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-2 border-[#D4A359]/50 bg-[#F7ECE2] shadow-xl">
              <Image
                src="/images/livros/hero-era-uma-vez.jpg"
                alt="Ilustração em aquarela de uma criança deitada com carinho sobre seu pet, olhando para nuvens sonhadoras no céu dourado"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
              {/* Selo poético no topo */}
              <div className="absolute top-4 left-4 rounded-full border border-[#D4A359]/60 bg-[#FDF8F3]/92 px-4 py-1.5 font-serif text-sm font-bold text-[#2F2420] shadow-sm backdrop-blur-xs">
                ✨ Era uma vez...
              </div>
              {/* Faixa acolhedora inferior */}
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-[#E9D9CC] bg-white/92 px-4 py-3 shadow-md backdrop-blur-xs">
                <p className="font-serif text-sm font-bold text-[#2F2420] sm:text-base">
                  Cada infância merece virar um livro inesquecível
                </p>
                <p className="mt-0.5 text-xs text-[#847067]">
                  Personalizamos o texto, a dedicatória e as ilustrações com a carinha da criança e
                  do seu pet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exemplos Reais do Trabalho dos Livros */}
      <section className="border-y border-[#E9D9CC] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4DDD5] px-3.5 py-1 text-xs font-semibold text-[#AE573D]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Veja por dentro do livro
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#2F2420] sm:text-4xl">
                Exemplos reais do que criamos para você
              </h2>
              <p className="mt-2 text-base text-[#5A4942]">
                Do primeiro &ldquo;Era uma vez&rdquo; até as páginas bônus para colorir: tudo é
                pensado com estética de editora infantil e intenção pedagógica.
              </p>
            </div>
            <Link
              href="/livros"
              className="inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-full border border-[#C86D51] px-5 text-xs font-semibold text-[#C86D51] transition-colors hover:bg-[#C86D51] hover:text-white sm:self-auto"
            >
              Folhear livro interativo
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BOOK_EXAMPLES_SHOWCASE.map((item) => (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#E9D9CC] bg-[#FDF8F3] shadow-xs transition-shadow hover:shadow-md"
              >
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden ${
                    item.isColoring ? 'bg-white p-2' : 'bg-[#F7ECE2]'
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
                    <div className="pointer-events-none absolute inset-x-3 top-3 rounded-xl bg-[#FDF8F3]/90 px-2.5 py-1.5 text-center shadow-xs backdrop-blur-xs">
                      <p className="font-serif text-xs font-bold text-[#2F2420]">
                        Sofia &amp; Pipoca
                      </p>
                      <p className="text-[10px] font-semibold text-[#C86D51]">
                        Meu Melhor Amigo Pet
                      </p>
                    </div>
                  )}
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/92 px-2.5 py-0.5 text-[11px] font-bold text-[#2F2420] shadow-2xs">
                    {item.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-1.5 p-5">
                  <h3 className="font-serif text-lg font-bold text-[#2F2420]">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-[#5A4942]">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packs de Livros Ilustrados */}
      <section id="packs-livros" className="scroll-mt-20 bg-[#F7ECE2] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#C86D51]">
              <BookHeart className="h-3.5 w-3.5" aria-hidden="true" />
              Packs de Livros Ilustrados
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#2F2420] sm:text-4xl">
              Escolha o pack ideal para eternizar essa história
            </h2>
            <p className="mt-2 text-base text-[#5A4942]">
              Temos opções digitais com entrega rápida, livros físicos para guardar na estante e o
              nosso combo afetivo exclusivo com bonequinha feita à mão.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {BOOK_PACKS.map((pack) => (
              <div
                key={pack.id}
                className={`flex flex-col overflow-hidden rounded-3xl border bg-white shadow-xs transition-shadow hover:shadow-lg ${
                  pack.highlight ? 'border-2 border-[#C86D51]' : 'border-[#E9D9CC]'
                }`}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#FDF8F3]">
                  <Image
                    src={pack.image}
                    alt={pack.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#AE573D] shadow-xs">
                    {pack.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-2xl font-bold text-[#2F2420]">{pack.title}</h3>
                      <span className="font-serif text-2xl font-bold text-[#C86D51]">
                        {pack.priceLabel}
                      </span>
                    </div>
                    <p className="text-sm text-[#5A4942]">{pack.subtitle}</p>
                    <p className="text-xs font-semibold text-[#847067]">{pack.deliveryLabel}</p>

                    <ul className="space-y-2 border-t border-[#E9D9CC] pt-3 text-sm text-[#5A4942]">
                      {pack.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#5E7E6C]"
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
                        ? 'bg-[#C86D51] text-white hover:bg-[#AE573D]'
                        : 'border border-[#C86D51] text-[#C86D51] hover:bg-[#C86D51] hover:text-white'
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
      <section className="border-t border-[#E9D9CC] bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF3E4] px-3.5 py-1 text-xs font-semibold text-[#847067]">
              <GraduationCap className="h-3.5 w-3.5 text-[#D4A359]" aria-hidden="true" />
              Pedagogia &amp; Tradição Artesanal
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#2F2420]">
              Por trás de cada página existe carinho de verdade
            </h2>
            <p className="text-base leading-relaxed text-[#5A4942]">
              Sou <strong>Elisama Alves</strong>, pedagoga, ilustradora e artesã. A{' '}
              <strong>ElisArte</strong> nasceu de mais de 30 anos de tradição familiar criando
              bonecas de pano, feltro, cenografia e pinturas — e hoje une esse universo afetivo à
              criação de <strong>livros infantis personalizados</strong> para eternizar a infância.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/galeria"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E9D9CC] bg-[#FDF8F3] px-5 text-sm font-semibold text-[#2F2420] hover:border-[#C86D51]"
              >
                <Palette className="h-4 w-4 text-[#C86D51]" aria-hidden="true" />
                Ver galeria de bonecas e pinturas
              </Link>
              <Link
                href="/encomendar"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#C86D51] px-5 text-sm font-semibold text-white hover:bg-[#AE573D]"
              >
                Personalizar minha história
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#E9D9CC] bg-[#2F2420] shadow-lg">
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
            <div className="bg-[#FDF8F3] px-5 py-3 text-xs text-[#847067]">
              Uma história sobre afeto, infância e lembranças que atravessam gerações.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
