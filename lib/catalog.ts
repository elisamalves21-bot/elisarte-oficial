export const ELISARTE_WHATSAPP =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || '5511976947419';

export const ELISARTE_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || 'elisarte.oficial@gmail.com';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${ELISARTE_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export interface BookPreviewPage {
  pageNumber: number;
  title: string;
  body: string;
  pedagogicalNote: string;
  illustrationKind: 'cover' | 'meeting' | 'adventure' | 'care' | 'bedtime' | 'coloring';
}

export const BEST_FRIEND_BOOK_PREVIEW: BookPreviewPage[] = [
  {
    pageNumber: 1,
    title: '[Nome] e as Aventuras com [Pet]',
    body: 'Uma história única criada especialmente para [Nome], com dedicatória carinhosa de quem te ama muito.',
    pedagogicalNote: 'Capa personalizada com o nome, a carinha da criança e seu melhor amigo pet.',
    illustrationKind: 'cover',
  },
  {
    pageNumber: 2,
    title: 'O Começo de uma Grande Amizade',
    body: 'Em uma manhã ensolarada, [Nome] descobriu que ter [Pet] por perto transformava qualquer dia comum em uma festa cheia de descobertas.',
    pedagogicalNote: 'Estimula o vínculo afetivo, a imaginação e o gosto pela leitura compartilhada.',
    illustrationKind: 'meeting',
  },
  {
    pageNumber: 3,
    title: 'O Jardim das Pegadas Mágicas',
    body: 'Juntos, [Nome] e [Pet] seguiram trilhas de folhas coloridas, aprenderam a ouvir com calma e descobriram que coragem cresce quando caminhamos juntos.',
    pedagogicalNote: 'Desenvolve autoconfiança, curiosidade e vocabulário emocional.',
    illustrationKind: 'adventure',
  },
  {
    pageNumber: 4,
    title: 'Cuidar é uma Forma de Amar',
    body: '[Nome] lembrou de colocar água fresquinha, dar carinho suave e respeitar o tempo de descanso de [Pet]. Afinal, todo amigo merece cuidado todos os dias!',
    pedagogicalNote: 'Ensina empatia, responsabilidade e respeito pelos animais desde a infância.',
    illustrationKind: 'care',
  },
  {
    pageNumber: 5,
    title: 'Boa Noite, Meu Melhor Amigo',
    body: 'Quando as estrelas acenderam no céu, [Nome] abraçou [Pet] bem quentinho, sabendo que amanhã teria mais uma história linda esperando pelos dois.',
    pedagogicalNote: 'Ideal para o ritual tranquilo de leitura antes de dormir em família.',
    illustrationKind: 'bedtime',
  },
  {
    pageNumber: 6,
    title: 'Bônus: Páginas para Colorir!',
    body: 'Acompanha 2 páginas exclusivas em traço limpo com [Nome] e [Pet] para a criança colorir e exercitar a coordenação motora!',
    pedagogicalNote: 'Trabalha coordenação motora fina, criatividade e autonomia.',
    illustrationKind: 'coloring',
  },
];

export interface PricingTier {
  id: string;
  productType: 'livro_pet' | 'combo_livro_boneca' | 'boneca_personalizada';
  formatType: 'digital_pdf' | 'impresso' | 'combo_especial' | 'fisico_artesanal';
  badge: string;
  title: string;
  priceLabel: string;
  deliveryLabel: string;
  highlight?: boolean;
  features: string[];
}

export const BOOK_PRICING_TIERS: PricingTier[] = [
  {
    id: 'livro-digital',
    productType: 'livro_pet',
    formatType: 'digital_pdf',
    badge: 'Mais rápido',
    title: 'Livro Personalizado Digital (PDF)',
    priceLabel: 'A partir de R$ 59',
    deliveryLabel: 'Entrega em 24h a 48h',
    features: [
      '12 páginas ilustradas com a criança e seu pet',
      'Dedicatória personalizada na abertura',
      'PDF em alta resolução pronto para celular ou impressão',
      'Bônus: 2 páginas exclusivas para colorir',
    ],
  },
  {
    id: 'combo-elisarte',
    productType: 'combo_livro_boneca',
    formatType: 'combo_especial',
    badge: 'Exclusivo ElisArte',
    title: 'Combo Livro + Bonequinha de Pano',
    priceLabel: 'Sob consulta',
    deliveryLabel: 'Feito à mão sob encomenda',
    highlight: true,
    features: [
      'Livro personalizado "Melhor Amigo Pet" (Digital + Impresso)',
      'Boneca ou boneco de pano artesanal igual ao personagem',
      'Embalagem afetiva pronta para presentear',
      'Acompanhamento de criação direto pelo WhatsApp',
    ],
  },
  {
    id: 'livro-impresso',
    productType: 'livro_pet',
    formatType: 'impresso',
    badge: 'Presente físico',
    title: 'Livro Personalizado Impresso',
    priceLabel: 'A partir de R$ 119',
    deliveryLabel: 'Produção + envio sob encomenda',
    features: [
      'Impressão colorida em papel encorpado de alta qualidade',
      'Versão digital em PDF inclusa de brinde',
      'Dedicatória especial assinada por quem presenteia',
      'Bônus: 2 páginas para colorir',
    ],
  },
];

export interface GalleryPiece {
  id: string;
  title: string;
  category: 'Bonecas de Pano' | 'Feltro' | 'Cenografia' | 'Pintura Artística';
  image: string;
  description: string;
}

export const GALLERY_PIECES: GalleryPiece[] = [
  {
    id: 'boneca-pijama',
    title: 'Boneca de Pano Afetiva',
    category: 'Bonecas de Pano',
    image: '/images/trabalho-boneca-pijama-hd.jpg',
    description: 'Peça artesanal costurada à mão com tecidos macios, pensada para acompanhar a infância inteira.',
  },
  {
    id: 'boneca-bailarina',
    title: 'Boneca Bailarina Personalizada',
    category: 'Bonecas de Pano',
    image: '/images/trabalho-boneca-bailarina.jpg',
    description: 'Detalhes delicados inspirados no jeitinho único da criança presenteada.',
  },
  {
    id: 'boneca-julia',
    title: 'Boneca Julia Sob Encomenda',
    category: 'Bonecas de Pano',
    image: '/images/trabalho-boneca-julia.jpg',
    description: 'Personalização de cabelo, roupinha e expressão feitos com carinho.',
  },
  {
    id: 'feltro-davi',
    title: 'Personagem em Feltro — Davi',
    category: 'Feltro',
    image: '/images/trabalho-feltro-davi.jpg',
    description: 'Modelagem artesanal em feltro ideal para decoração infantil e presentes.',
  },
  {
    id: 'pano-feltro',
    title: 'Coleção Pano & Feltro',
    category: 'Feltro',
    image: '/images/portfolio-pano-feltro.jpg',
    description: 'Peças lúdicas para quarto infantil, pedagogia e contação de histórias.',
  },
  {
    id: 'cenografia-cordel',
    title: 'Cenografia Cultural — Cordel',
    category: 'Cenografia',
    image: '/images/trabalho-cenografia-cordel.jpg',
    description: 'Criação artística temática para eventos escolares e apresentações.',
  },
  {
    id: 'cenografia-igreja',
    title: 'Cenografia Temática',
    category: 'Cenografia',
    image: '/images/trabalho-cenografia-igreja.jpg',
    description: 'Ambientação completa com recortes, pintura e composição visual.',
  },
  {
    id: 'pintura-parede',
    title: 'Pintura Mural Artística',
    category: 'Pintura Artística',
    image: '/images/trabalho-pintura-parede.jpg',
    description: 'Ampliação de desenhos e pintura manual para quartos e espaços pedagógicos.',
  },
  {
    id: 'pintura-gumball',
    title: 'Ilustração e Pintura — Gumball',
    category: 'Pintura Artística',
    image: '/images/trabalho-pintura-gumball.png',
    description: 'Cores vibrantes e traço fiel feitos sob encomenda.',
  },
  {
    id: 'pintura-coragem',
    title: 'Pintura Artística — Coragem',
    category: 'Pintura Artística',
    image: '/images/trabalho-pintura-coragem.png',
    description: 'Desenho ampliado e pintura cheia de personalidade.',
  },
  {
    id: 'pintura-billy-mandy',
    title: 'Pintura Temática Personalizada',
    category: 'Pintura Artística',
    image: '/images/trabalho-pintura-billy-mandy.png',
    description: 'Arte sob medida para fãs de animação e decoração criativa.',
  },
  {
    id: 'pintura-simpsons-addams',
    title: 'Arte Mural Temática',
    category: 'Pintura Artística',
    image: '/images/trabalho-pintura-simpsons-addams.jpg',
    description: 'Composição criativa feita à mão em grande formato.',
  },
];

export const ORDER_PRODUCT_LABELS: Record<string, string> = {
  livro_pet: 'Livro Personalizado — Melhor Amigo Pet',
  combo_livro_boneca: 'Combo Livro Personalizado + Bonequinha',
  boneca_personalizada: 'Boneca/Boneco Personalizado por Foto',
  artesanato_pintura: 'Feltro, Cenografia ou Pintura Artística',
};

export const ORDER_FORMAT_LABELS: Record<string, string> = {
  digital_pdf: 'Digital (PDF + Colorir)',
  impresso: 'Impresso + PDF',
  combo_especial: 'Combo Livro + Bonequinha',
  fisico_artesanal: 'Peça Artesanal Sob Encomenda',
};

export const ORDER_STATUS_LABELS: Record<string, string> = {
  novo: 'Novo pedido',
  em_criacao: 'Em criação',
  pronto: 'Pronto para entrega',
  entregue: 'Entregue',
  cancelado: 'Cancelado',
};
