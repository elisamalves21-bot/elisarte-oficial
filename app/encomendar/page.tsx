import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OrderForm } from '@/components/orders/order-form';

export const metadata: Metadata = {
  title: 'Encomendar Personalizado | ElisArte',
  description:
    'Envie os detalhes do seu livro infantil personalizado, boneca de pano ou combo afetivo ElisArte.',
};

export default function OrderPage() {
  return (
    <section className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-serif text-3xl font-bold text-white sm:text-5xl">
          Faça sua encomenda
        </h1>
        <p className="mt-2 text-base text-[#EBDCFA]">
          Preencha com carinho os detalhes da criança, do pet ou da peça desejada. Assim que
          enviar, combinamos a prévia e o prazo pelo WhatsApp!
        </p>
      </div>

      <Suspense
        fallback={
          <div className="mx-auto max-w-3xl rounded-3xl border border-[#F2C45A]/35 bg-[#3A1D5C]/90 p-8 text-center text-sm text-[#EBDCFA]">
            Carregando formulário de encomenda...
          </div>
        }
      >
        <OrderForm />
      </Suspense>
    </section>
  );
}
