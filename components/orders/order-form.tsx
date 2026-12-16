'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  ORDER_FORMAT_LABELS,
  ORDER_PRODUCT_LABELS,
} from '@/lib/catalog';
import { getSupabaseBrowserClient, isSupabaseConfigured } from '@/lib/supabase/browser';

const MAX_PHOTO_BYTES = 2 * 1024 * 1024;
const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

interface SubmittedOrder {
  orderCode: string;
  whatsappUrl: string;
  savedInDatabase: boolean;
}

export function OrderForm() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get('produto') || 'livro_pet';
  const initialFormat = searchParams.get('formato') || 'digital_pdf';
  const initialChild = searchParams.get('crianca') || '';
  const initialPet = searchParams.get('pet') || '';

  const [productType, setProductType] = useState(
    ['livro_pet', 'combo_livro_boneca', 'boneca_personalizada', 'artesanato_pintura'].includes(
      initialProduct
    )
      ? initialProduct
      : 'livro_pet'
  );
  const [formatType, setFormatType] = useState(
    ['digital_pdf', 'impresso', 'fisico_artesanal', 'combo_especial'].includes(initialFormat)
      ? initialFormat
      : 'digital_pdf'
  );

  const [customerName, setCustomerName] = useState('');
  const [customerWhatsapp, setCustomerWhatsapp] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [childName, setChildName] = useState(initialChild);
  const [childAge, setChildAge] = useState('');
  const [childTraits, setChildTraits] = useState('');
  const [petName, setPetName] = useState(initialPet);
  const [petSpecies, setPetSpecies] = useState('Cachorro');
  const [dedication, setDedication] = useState('');
  const [notes, setNotes] = useState('');
  const [referenceFile, setReferenceFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedOrder | null>(null);

  const isBookOrder = productType === 'livro_pet' || productType === 'combo_livro_boneca';

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    setFileError(null);
    const file = event.target.files?.[0] ?? null;
    event.target.value = '';
    if (!file) return;

    if (!ALLOWED_TYPES.has(file.type)) {
      setFileError('Envie apenas imagem JPG, PNG ou WebP.');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setFileError('A imagem ultrapassa o limite de 2 MB. Escolha uma foto mais leve.');
      return;
    }

    setReferenceFile(file);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    if (customerName.trim().length < 2) {
      setFormError('Informe seu nome para registrarmos o pedido.');
      return;
    }
    if (customerWhatsapp.replace(/\D/g, '').length < 8) {
      setFormError('Informe um número de WhatsApp válido com DDD.');
      return;
    }

    setSubmitting(true);

    const savedCode = `EA-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    let savedInDatabase = false;

    try {
      const supabase = getSupabaseBrowserClient();
      if (supabase && isSupabaseConfigured()) {
        let uploadedPath: string | null = null;

        if (referenceFile) {
          const ext =
            referenceFile.type === 'image/png'
              ? 'png'
              : referenceFile.type === 'image/webp'
                ? 'webp'
                : 'jpg';
          const path = `pedidos/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
          const { error: uploadError } = await supabase.storage
            .from('order-references')
            .upload(path, referenceFile, {
              contentType: referenceFile.type,
              upsert: false,
            });

          if (!uploadError) {
            uploadedPath = path;
          }
        }

        const { error: insertError } = await supabase.from('custom_orders').insert({
          order_code: savedCode,
          product_type: productType,
          format_type: formatType,
          customer_name: customerName.trim(),
          customer_whatsapp: customerWhatsapp.trim(),
          customer_email: customerEmail.trim(),
          child_name: childName.trim(),
          child_age: childAge.trim(),
          child_traits: childTraits.trim(),
          pet_name: petName.trim(),
          pet_species: petSpecies.trim(),
          dedication: dedication.trim(),
          notes: notes.trim(),
          reference_photo_path: uploadedPath,
          status: 'novo',
        });

        if (!insertError) {
          savedInDatabase = true;
        }
      }

      const lines = [
        `Olá ElisArte! Acabei de enviar minha encomenda (${savedCode}):`,
        `• Produto: ${ORDER_PRODUCT_LABELS[productType] ?? productType}`,
        `• Formato: ${ORDER_FORMAT_LABELS[formatType] ?? formatType}`,
        `• Meu nome: ${customerName.trim()}`,
      ];

      if (childName.trim()) {
        lines.push(
          `• Criança: ${childName.trim()}${childAge.trim() ? ` (${childAge.trim()})` : ''}`
        );
      }
      if (childTraits.trim()) lines.push(`• Características: ${childTraits.trim()}`);
      if (petName.trim()) lines.push(`• Pet: ${petName.trim()} (${petSpecies})`);
      if (dedication.trim()) lines.push(`• Dedicatória: "${dedication.trim()}"`);
      if (notes.trim()) lines.push(`• Observações: ${notes.trim()}`);

      setSubmitted({
        orderCode: savedCode,
        whatsappUrl: buildWhatsAppUrl(lines.join('\n')),
        savedInDatabase,
      });
    } catch {
      setFormError('Não foi possível registrar o pedido agora. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#5E7E6C]/40 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#5E7E6C]/15 text-[#5E7E6C]">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className="mt-4 font-serif text-3xl font-bold text-[#2F2420]">
          Pedido recebido com carinho!
        </h2>
        <p className="mt-2 text-sm text-[#5A4942]">
          Código do seu pedido:{' '}
          <strong className="rounded-lg bg-[#FBF3E4] px-2.5 py-1 font-mono text-[#2F2420]">
            {submitted.orderCode}
          </strong>
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#5A4942]">
          {submitted.savedInDatabase
            ? 'Seus dados já foram salvos com segurança no painel da ElisArte. Clique abaixo para confirmar os detalhes e o prazo pelo WhatsApp!'
            : 'Clique no botão abaixo para enviar o resumo prontinho direto para o WhatsApp da ElisArte!'}
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={submitted.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C86D51] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#AE573D]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Confirmar no WhatsApp da ElisArte
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full border border-[#E9D9CC] bg-[#FDF8F3] px-6 text-sm font-semibold text-[#2F2420]"
          >
            Fazer outro pedido
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-[#E9D9CC] bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="order-product" className="block text-sm font-semibold text-[#2F2420]">
            1. O que você deseja encomendar?
          </label>
          <select
            id="order-product"
            value={productType}
            onChange={(e) => setProductType(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-[#E9D9CC] bg-[#FDF8F3] px-3.5 text-sm text-[#2F2420] focus:border-[#C86D51] focus:outline-none"
          >
            <option value="livro_pet">Livro Personalizado — Melhor Amigo Pet</option>
            <option value="combo_livro_boneca">Combo Livro Personalizado + Bonequinha</option>
            <option value="boneca_personalizada">Boneca/Boneco Personalizado por Foto</option>
            <option value="artesanato_pintura">Feltro, Cenografia ou Pintura Artística</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="order-format" className="block text-sm font-semibold text-[#2F2420]">
            2. Formato desejado
          </label>
          <select
            id="order-format"
            value={formatType}
            onChange={(e) => setFormatType(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-[#E9D9CC] bg-[#FDF8F3] px-3.5 text-sm text-[#2F2420] focus:border-[#C86D51] focus:outline-none"
          >
            <option value="digital_pdf">Digital em PDF + 2 páginas de colorir</option>
            <option value="impresso">Livro Impresso + PDF de brinde</option>
            <option value="combo_especial">Combo Livro + Bonequinha de Pano</option>
            <option value="fisico_artesanal">Peça Artesanal Física sob encomenda</option>
          </select>
        </div>
      </div>

      {/* Dados da cliente */}
      <div className="space-y-4 border-t border-[#E9D9CC] pt-5">
        <h2 className="font-serif text-xl font-bold text-[#2F2420]">Seus dados de contato</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label htmlFor="cust-name" className="block text-xs font-semibold text-[#5A4942]">
              Seu nome *
            </label>
            <input
              id="cust-name"
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Seu nome completo"
              className="min-h-[44px] w-full rounded-xl border border-[#E9D9CC] bg-white px-3.5 text-sm text-[#2F2420] focus:border-[#C86D51] focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="cust-wa" className="block text-xs font-semibold text-[#5A4942]">
              WhatsApp com DDD *
            </label>
            <input
              id="cust-wa"
              type="tel"
              required
              value={customerWhatsapp}
              onChange={(e) => setCustomerWhatsapp(e.target.value)}
              placeholder="(11) 99999-0000"
              className="min-h-[44px] w-full rounded-xl border border-[#E9D9CC] bg-white px-3.5 text-sm text-[#2F2420] focus:border-[#C86D51] focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="cust-email" className="block text-xs font-semibold text-[#5A4942]">
              E-mail (para entrega do PDF)
            </label>
            <input
              id="cust-email"
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="voce@email.com"
              className="min-h-[44px] w-full rounded-xl border border-[#E9D9CC] bg-white px-3.5 text-sm text-[#2F2420] focus:border-[#C86D51] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Personalização */}
      <div className="space-y-4 border-t border-[#E9D9CC] pt-5">
        <h2 className="font-serif text-xl font-bold text-[#2F2420]">
          {isBookOrder ? 'Detalhes da criança e do pet' : 'Detalhes da personalização'}
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="child-name" className="block text-xs font-semibold text-[#5A4942]">
              Nome da criança (ou pessoa homenageada)
            </label>
            <input
              id="child-name"
              type="text"
              value={childName}
              onChange={(e) => setChildName(e.target.value)}
              placeholder="Ex.: Sofia"
              className="min-h-[44px] w-full rounded-xl border border-[#E9D9CC] bg-white px-3.5 text-sm text-[#2F2420] focus:border-[#C86D51] focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="child-age" className="block text-xs font-semibold text-[#5A4942]">
              Idade
            </label>
            <input
              id="child-age"
              type="text"
              value={childAge}
              onChange={(e) => setChildAge(e.target.value)}
              placeholder="Ex.: 5 anos"
              className="min-h-[44px] w-full rounded-xl border border-[#E9D9CC] bg-white px-3.5 text-sm text-[#2F2420] focus:border-[#C86D51] focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="child-traits" className="block text-xs font-semibold text-[#5A4942]">
            Características (cabelo, olhos, cor favorita, óculos, jeitinho)
          </label>
          <input
            id="child-traits"
            type="text"
            value={childTraits}
            onChange={(e) => setChildTraits(e.target.value)}
            placeholder="Ex.: Cabelo cacheado castanho, ama cor rosa e brincar no jardim"
            className="min-h-[44px] w-full rounded-xl border border-[#E9D9CC] bg-white px-3.5 text-sm text-[#2F2420] focus:border-[#C86D51] focus:outline-none"
          />
        </div>

        {isBookOrder && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="pet-name" className="block text-xs font-semibold text-[#5A4942]">
                Nome do melhor amigo pet
              </label>
              <input
                id="pet-name"
                type="text"
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                placeholder="Ex.: Tom, Pipoca ou Piu"
                className="min-h-[44px] w-full rounded-xl border border-[#E9D9CC] bg-white px-3.5 text-sm text-[#2F2420] focus:border-[#C86D51] focus:outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="pet-species" className="block text-xs font-semibold text-[#5A4942]">
                Tipo do pet
              </label>
              <select
                id="pet-species"
                value={petSpecies}
                onChange={(e) => setPetSpecies(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#E9D9CC] bg-white px-3.5 text-sm text-[#2F2420] focus:border-[#C86D51] focus:outline-none"
              >
                <option value="Cachorro">Cachorro</option>
                <option value="Gato">Gato</option>
                <option value="Passarinho">Passarinho</option>
                <option value="Outro amiguinho">Outro amiguinho</option>
              </select>
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="dedication" className="block text-xs font-semibold text-[#5A4942]">
            Frase de dedicatória (para a primeira página ou cartão presente)
          </label>
          <textarea
            id="dedication"
            rows={2}
            value={dedication}
            onChange={(e) => setDedication(e.target.value)}
            placeholder="Ex.: Com todo amor da mamãe e do papai para o seu aniversário!"
            className="w-full rounded-xl border border-[#E9D9CC] bg-white p-3 text-sm text-[#2F2420] focus:border-[#C86D51] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="order-notes" className="block text-xs font-semibold text-[#5A4942]">
            Outras observações ou data especial
          </label>
          <textarea
            id="order-notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ex.: Preciso para o dia 25, o pet é branco com orelhas pretas..."
            className="w-full rounded-xl border border-[#E9D9CC] bg-white p-3 text-sm text-[#2F2420] focus:border-[#C86D51] focus:outline-none"
          />
        </div>

        {/* Upload opcional privado */}
        <div className="rounded-2xl border-2 border-dashed border-[#E9D9CC] bg-[#FDF8F3] p-5 text-center">
          <Upload className="mx-auto h-6 w-6 text-[#C86D51]" aria-hidden="true" />
          <p className="mt-1.5 text-sm font-semibold text-[#2F2420]">
            Foto de referência (opcional — até 2 MB)
          </p>
          <p className="mt-0.5 text-xs text-[#847067]">
            Sua foto fica em armazenamento privado — apenas a Elisama tem acesso.
          </p>
          <label
            htmlFor="order-ref-photo"
            className="mt-3 inline-flex min-h-[38px] cursor-pointer items-center rounded-full border border-[#C86D51] bg-white px-4 text-xs font-semibold text-[#C86D51] hover:bg-[#C86D51] hover:text-white"
          >
            {referenceFile ? `Selecionada: ${referenceFile.name}` : 'Escolher imagem (JPG, PNG, WebP)'}
          </label>
          <input
            id="order-ref-photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="sr-only"
          />
          {fileError && <p className="mt-2 text-xs font-semibold text-red-600">{fileError}</p>}
        </div>
      </div>

      {formError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      <div className="space-y-2.5">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C86D51] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#AE573D] disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Registrando seu pedido...
            </>
          ) : (
            'Enviar encomenda personalizada'
          )}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-xs text-[#847067]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#5E7E6C]" aria-hidden="true" />
          Dados protegidos com privacidade — nenhum outro cliente vê sua encomenda.
        </p>
      </div>
    </form>
  );
}
