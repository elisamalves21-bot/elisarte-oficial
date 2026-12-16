import type { Metadata } from 'next';
import { ArtGallery } from '@/components/gallery/art-gallery';

export const metadata: Metadata = {
  title: 'Galeria de Trabalhos Reais | ElisArte',
  description:
    'Explore a galeria em alta definição com fotos reais de bonecas de pano, feltro, cenografia e pinturas artísticas feitas pelo ateliê ElisArte.',
};

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-2xl space-y-2">
        <h1 className="font-serif text-3xl font-bold text-[#2D1247] sm:text-5xl">
          Galeria do Ateliê
        </h1>
        <p className="text-base text-[#513B69]">
          Trabalhos reais em bonecas de pano, feltro, cenografia e pintura artística — todas as
          fotos em alta definição, encaixadas por inteiro para você ver cada detalhe.
        </p>
      </div>

      <ArtGallery />
    </section>
  );
}
