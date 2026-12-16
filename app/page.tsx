import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookHeart,
  GraduationCap,
  Heart,
  Palette,
  PawPrint,
  Sparkles,
} from 'lucide-react';
import { BOOK_PRICING_TIERS } from '@/lib/catalog';

const PILLARS = [
  {
    icon: BookHeart,
    badge: 'Novidade',
    title: 'Livros Infantis Personalizados',
    description:
      'A criança e o seu melhor amigo pet viram protagonistas de uma história ilustrada com dedicatória e páginas de colorir.',
    href: '/livros',
    cta: 'Testar prévia ao vivo',
  },
  {
    icon: Heart,
    badge: '+30 anos de tradição',
    title: 'Bonecas de Pano Afetivas',
    description:
      'Bonecas e bonecos feitos à mão a partir de fotos e histórias reais — presentes que atravessam gerações.',
    href: '/galeria',
    cta: 'Ver galeria real',
  },
  {
    icon: Palette,
    badge: 'Sob medida',
    title: 'Feltro, Cenografia & Pintura',
    description:
      'Ampliação de desenhos, pinturas artísticas e cenários lúdicos para quartos infantis, escolas e eventos.',
    href: '/encomendar?produto=artesanato_pintura',
    cta: 'Solicitar orçamento',
  },
] as const;

export default function HomePage() {
  return (
    <div>
      {/* Hero Editorial */}
      <section className="py-10 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A359]/50 bg-[#FBF3E4] px-4 py-1.5 text-xs font-semibold text-[#5A4942]">
              <Sparkles className="h-3.5 w-3.5 text-[#D4A359]" aria-hidden="true" />
              Pedagogia • Histórias Personalizadas • +30 Anos de Artesanato
            </div>

            <h1 className="font-serif text-4xl leading-[1.15] font-bold tracking-tight text-[#2F2420] sm:text-5xl">
              Histórias que abraçam.{' '}
              <span className="text-[#C86D51]">Arte personalizada</span> que fica para sempre.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#5A4942] sm:text-lg">
              Na <strong>ElisArte</strong>, unimos o olhar pedagógico, a ilustração e mais de 30
              anos de tradição artesanal para criar{' '}
              <strong>livros infantis personalizados</strong> e{' '}
              <strong>bonecas de pano únicas</strong> feitas sob medida para quem você ama.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/livros"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#C86D51] px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#AE573D]"
              >
                <BookHeart className="h-4 w-4" aria-hidden="true" />
                Personalizar um Livro
              </Link>
              <Link
                href="/encomendar"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#2F2420]/20 bg-white px-7 text-sm font-semibold text-[#2F2420] transition-colors hover:border-[#C86D51] hover:text-[#C86D51]"
              >
                Fazer Encomenda
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-wrap gap-6 border-t border-[#E9D9CC] pt-5 text-xs text-[#847067]">
              <div>
                <strong className="block font-serif text-xl text-[#2F2420]">+30 anos</strong>
                de tradição artesanal
              </div>
              <div>
                <strong className="block font-serif text-xl text-[#2F2420]">Pedagogia</strong>
                histórias com propósito
              </div>
              <div>
                <strong className="block font-serif text-xl text-[#2F2420]">100% Único</strong>
                com o nome da criança
              </div>
            </div>
          </div>

          {/* Destaque visual com foto real da boneca HD */}
          <div className="relative">
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-[2rem] border-2 border-[#D4A359]/45 bg-[#F7ECE2] shadow-xl">
              <Image
                src="/images/trabalho-boneca-pijama-hd.jpg"
                alt="Boneca de pano artesanal ElisArte feita à mão"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-[#E9D9CC] bg-white/95 p-4 shadow-md backdrop-blur-xs">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-serif text-base font-bold text-[#2F2420]">
                      Exclusivo: Combo Livro + Bonequinha
                    </p>
                    <p className="mt-0.5 text-xs text-[#847067]">
                      A criança lê sua própria história abraçada com sua boneca de pano!
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#F4DDD5] px-3 py-1 text-[11px] font-bold text-[#AE573D]">
                    Afetivo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destaque Lançamento: Livro "Meu Melhor Amigo Pet" */}
      <section className="border-y border-[#E9D9CC] bg-[#F7ECE2] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#C86D51]">
                <PawPrint className="h-3.5 w-3.5" aria-hidden="true" />
                Lançamento Editorial ElisArte
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#2F2420] sm:text-4xl">
                Livro Personalizado: &ldquo;Meu Melhor Amigo Pet&rdquo;
              </h2>
              <p className="text-base leading-relaxed text-[#5A4942]">
                Imagine o brilho nos olhos do seu filho ou filha ao se ver como protagonista de um
                livro lindo ao lado do seu cachorrinho ou gatinho! Criado por uma pedagoga para
                incentivar a leitura, a empatia e o amor pelos animais.
              </p>

              <ul className="grid grid-cols-1 gap-2.5 pt-1 text-sm text-[#2F2420] sm:grid-cols-2">
                <li className="rounded-xl bg-white/85 px-3.5 py-2.5 font-medium">
                  ✓ Nome e carinha da criança
                </li>
                <li className="rounded-xl bg-white/85 px-3.5 py-2.5 font-medium">
                  ✓ O pet real da família na história
                </li>
                <li className="rounded-xl bg-white/85 px-3.5 py-2.5 font-medium">
                  ✓ Dedicatória personalizada dos pais
                </li>
                <li className="rounded-xl bg-white/85 px-3.5 py-2.5 font-medium">
                  ✓ +2 páginas bônus para colorir
                </li>
              </ul>

              <div className="pt-2">
                <Link
                  href="/livros"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#2F2420] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#C86D51]"
                >
                  Testar o nome da criança na prévia
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {BOOK_PRICING_TIERS.slice(0, 2).map((tier) => (
                <div
                  key={tier.id}
                  className={`flex flex-col justify-between rounded-3xl border p-6 ${
                    tier.highlight
                      ? 'border-[#C86D51] bg-white shadow-md'
                      : 'border-[#E9D9CC] bg-[#FDF8F3]'
                  }`}
                >
                  <div className="space-y-2">
                    <span className="inline-block rounded-full bg-[#F4DDD5] px-3 py-1 text-[11px] font-bold text-[#AE573D]">
                      {tier.badge}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[#2F2420]">{tier.title}</h3>
                    <p className="text-lg font-bold text-[#C86D51]">{tier.priceLabel}</p>
                    <p className="text-xs text-[#847067]">{tier.deliveryLabel}</p>
                  </div>
                  <Link
                    href={`/encomendar?produto=${tier.productType}&formato=${tier.formatType}`}
                    className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#C86D51] px-4 text-xs font-semibold text-[#C86D51] transition-colors hover:bg-[#C86D51] hover:text-white"
                  >
                    Quero este
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Os 3 Pilares */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-serif text-3xl font-bold text-[#2F2420]">O que criamos no Ateliê</h2>
            <p className="mt-2 text-base text-[#5A4942]">
              Cada projeto nasce de uma conversa carinhosa, unindo técnica artesanal e pedagogia.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PILLARS.map(({ icon: Icon, badge, title, description, href, cta }) => (
              <div
                key={title}
                className="flex flex-col justify-between rounded-3xl border border-[#E9D9CC] bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4DDD5] text-[#C86D51]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#FBF3E4] px-3 py-1 text-[11px] font-semibold text-[#847067]">
                      {badge}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#2F2420]">{title}</h3>
                  <p className="text-sm leading-relaxed text-[#5A4942]">{description}</p>
                </div>

                <Link
                  href={href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C86D51] hover:underline"
                >
                  {cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nossa História + Vídeo (fácil de substituir depois) */}
      <section className="border-t border-[#E9D9CC] bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF3E4] px-3.5 py-1 text-xs font-semibold text-[#847067]">
              <GraduationCap className="h-3.5 w-3.5 text-[#D4A359]" aria-hidden="true" />
              Por trás da ElisArte
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#2F2420]">
              Uma história de família, pedagogia e afeto
            </h2>
            <p className="text-base leading-relaxed text-[#5A4942]">
              A <strong>ElisArte</strong> carrega mais de 30 anos de amor pelo fazer manual,
              inspirado no cuidado de mãe para filha. Hoje, unindo a formação em{' '}
              <strong>Pedagogia</strong>, o desenho e a paixão por contar histórias, criamos
              lembranças que acolhem a infância e emocionam toda a família.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/galeria"
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#E9D9CC] bg-[#FDF8F3] px-5 text-sm font-semibold text-[#2F2420] hover:border-[#C86D51]"
              >
                Ver galeria completa
              </Link>
              <Link
                href="/encomendar"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#C86D51] px-5 text-sm font-semibold text-white hover:bg-[#AE573D]"
              >
                Iniciar minha encomenda
              </Link>
            </div>
          </div>

          {/* Player modular — basta trocar public/video/historia-elisarte.mp4 quando quiser */}
          <div className="overflow-hidden rounded-3xl border border-[#E9D9CC] bg-[#2F2420] shadow-lg">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/images/trabalho-boneca-pijama-hd.jpg"
              className="aspect-video w-full object-cover"
            >
              <source src="/video/historia-elisarte.mp4" type="video/mp4" />
              Seu navegador não suporta a reprodução de vídeo.
            </video>
            <div className="bg-[#FDF8F3] px-5 py-3 text-xs text-[#847067]">
              História inspirada na bonequinha de pano que acompanha gerações.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
