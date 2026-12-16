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
  image: string;
  imageAlt: string;
  isCover?: boolean;
  isColoring?: boolean;
}

export const BEST_FRIEND_BOOK_PREVIEW: BookPreviewPage[] = [
  {
    pageNumber: 1,
    title: 'O Livro Especial de [Nome] e [Pet]',
    body: 'Era uma vez uma casa cheia de carinho, onde a família inteira descobriu que algumas histórias merecem virar livro — com dedicatória ilustrada e ilustrações criadas a partir das fotos de quem você ama.',
    pedagogicalNote: 'Capa personalizada em aquarela inspirada nas fotos reais da criança, da família e do pet.',
    image: '/images/livros/luiza-1-aninho/01-capa-trio.jpg',
    imageAlt: 'Capa ilustrada em aquarela com irmãos e cachorrinho cercados por flores e borboletas',
    isCover: true,
  },
  {
    pageNumber: 2,
    title: 'Antes da Grande Chegada',
    body: 'Nos fins de tarde tranquilos, deitados na grama olhando para as nuvens ao lado do fiel [Pet], parecia faltar apenas um pedacinho mágico para aquela casa ficar completa...',
    pedagogicalNote: 'Narrativa corrida e poética que desperta a imaginação, o afeto e a escuta atenta na infância.',
    image: '/images/livros/luiza-1-aninho/02-henry-zizu-nuvens.jpg',
    imageAlt: 'Menino e cachorrinho branquinho deitados na grama olhando para as nuvens em aquarela',
  },
  {
    pageNumber: 3,
    title: 'A Casa Se Encheu de Luz',
    body: 'Até que [Nome] chegou — pequenininha e cheia de alegria! Os olhos da mamãe e do papai brilharam de felicidade e a casa inteira ganhou mais cor, música e um amor infinito.',
    pedagogicalNote: 'Valoriza os laços familiares, o orgulho dos pais e o vínculo afetivo entre irmãos e pets.',
    image: '/images/livros/luiza-1-aninho/03-chegada-luiza-sala.jpg',
    imageAlt: 'Irmãos abraçados na sala iluminada com o cachorrinho sorrindo ao lado em aquarela',
  },
  {
    pageNumber: 4,
    title: 'Bolinhas de Sabão e Gargalhadas',
    body: 'Os meses passaram voando entre bolinhas de sabão pela sala, brinquedos pelo tapete e [Pet] correndo feliz como o melhor amigo de todas as aventuras de [Nome]!',
    pedagogicalNote: 'Estimula o brincar livre, a empatia e o cuidado carinhoso com os animais.',
    image: '/images/livros/luiza-1-aninho/04-trio-bolinhas-sabao.jpg',
    imageAlt: 'Crianças e cachorrinho brincando com bolinhas de sabão e brinquedos no tapete colorido',
  },
  {
    pageNumber: 5,
    title: 'Uma Celebração para Guardar para Sempre',
    body: 'E no grande dia de comemorar, cercados por flores, borboletas e abraços apertados, toda a família celebrou que o amor não se divide — ele se multiplica todos os dias!',
    pedagogicalNote: 'Inclui ainda espaço para colar foto da lembrancinha e 2 páginas bônus exclusivas para colorir.',
    image: '/images/livros/luiza-1-aninho/05-festa-1-aninho.jpg',
    imageAlt: 'Festa encantada de primeiro aninho em aquarela com bolinho, velinha, borboletas e cachorrinho',
  },
];

export interface BookExampleShowcase {
  id: string;
  tag: string;
  title: string;
  caption: string;
  image: string;
  isCover?: boolean;
  isColoring?: boolean;
}

export interface FeaturedSampleBook {
  id: string;
  styleBadge: string;
  title: string;
  subtitle: string;
  coverImage: string;
  href: string;
  themeNote: string;
}

export const FEATURED_SAMPLE_BOOKS: FeaturedSampleBook[] = [
  {
    id: 'luiza-1-aninho',
    styleBadge: 'Estilo Aquarela Clássica',
    title: 'O Primeiro Aninho da Luiza',
    subtitle: 'Com Henry, Papai, Mamãe e Zizu • 16 páginas',
    coverImage: '/images/livros/luiza-1-aninho/01-capa-trio.jpg',
    href: '/livros/primeiro-aninho-luiza.html',
    themeNote: 'Família, chegada de irmãos, 1º aninho e amor pelos pets',
  },
  {
    id: 'asafe-primeiro-dia',
    styleBadge: 'Estilo Stop Motion (Massinha)',
    title: 'O Primeiro Dia de Aula de Asafe',
    subtitle: 'Com Maria Alice, Pietro e a Querida Professora • 16 páginas',
    coverImage: '/images/livros/asafe-primeiro-dia/01-capa-escolinha.jpg',
    href: '/livros/primeiro-dia-asafe.html',
    themeNote: 'Adaptação escolar, coragem entre irmãos e novas amizades',
  },
];

export const BOOK_EXAMPLES_SHOWCASE: BookExampleShowcase[] = [
  {
    id: 'ex-capa-aquarela',
    tag: 'Estilo Aquarela',
    title: 'Capa Criada a Partir das Fotos',
    caption: 'Transformamos as fotos da sua família e do seu pet em ilustrações suaves de livro infantil clássico.',
    image: '/images/livros/luiza-1-aninho/01-capa-trio.jpg',
  },
  {
    id: 'ex-stop-motion-capa',
    tag: 'Estilo Stop Motion',
    title: 'Cenas em Massinha Artesanal',
    caption: 'Textura encantadora de bonequinhos feitos à mão, perfeita para histórias de escola, coragem e descobertas.',
    image: '/images/livros/asafe-primeiro-dia/02-portao-coragem.jpg',
  },
  {
    id: 'ex-brincadeira',
    tag: 'História Corrida',
    title: 'Narrativa Cheia de Sentimento',
    caption: 'Escrita com olhar pedagógico envolvendo família, irmãos, professores e pets — com dedicatória em giz de cera.',
    image: '/images/livros/asafe-primeiro-dia/04-parquinho-pietro.jpg',
  },
  {
    id: 'ex-festa',
    tag: 'Edição 16 Páginas',
    title: 'Pronto para Folhear, Imprimir e Colorir',
    caption: 'Formato livro aberto (16 páginas padrão gráfica), espaço para foto de lembrança e 2 bônus para colorir!',
    image: '/images/livros/luiza-1-aninho/05-festa-1-aninho.jpg',
  },
];

export interface BookPack {
  id: string;
  productType: 'livro_pet' | 'combo_livro_boneca' | 'boneca_personalizada';
  formatType: 'digital_pdf' | 'impresso' | 'combo_especial' | 'fisico_artesanal';
  badge: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  deliveryLabel: string;
  image: string;
  highlight?: boolean;
  features: string[];
}

export const BOOK_PACKS: BookPack[] = [
  {
    id: 'pack-digital',
    productType: 'livro_pet',
    formatType: 'digital_pdf',
    badge: 'Mais escolhido',
    title: 'Pack Digital — Livro Personalizado (16 págs)',
    subtitle: 'Ideal para receber rapidinho, ler no celular/tablet ou imprimir em casa.',
    priceLabel: 'R$ 59',
    deliveryLabel: 'Entrega em 24h a 48h',
    image: '/images/livros/luiza-1-aninho/01-capa-trio.jpg',
    features: [
      '16 páginas em formato livro aberto (história corrida personalizada)',
      'Dedicatória ilustrada + espaço para colar foto de lembrança',
      'PDF em alta resolução pronto para celular e gráfica',
      '2 páginas bônus exclusivas para colorir',
    ],
  },
  {
    id: 'pack-colecao',
    productType: 'livro_pet',
    formatType: 'digital_pdf',
    badge: 'Melhor custo-benefício',
    title: 'Pack Coleção — 3 Histórias Ilustradas',
    subtitle: 'Três livros completos para acompanhar diferentes momentos da infância.',
    priceLabel: 'R$ 139',
    deliveryLabel: 'Entrega digital em até 72h',
    image: '/images/livros/luiza-1-aninho/02-henry-zizu-nuvens.jpg',
    highlight: true,
    features: [
      '3 livros personalizados: 1º Aninho / Família, Melhor Amigo Pet e Hora de Dormir',
      'Dedicatórias ilustradas e espaço de foto em cada volume',
      'Caderno bônus com 6 páginas exclusivas para colorir',
      'Economia especial no pacote completo',
    ],
  },
  {
    id: 'pack-impresso',
    productType: 'livro_pet',
    formatType: 'impresso',
    badge: 'Presente físico',
    title: 'Pack Presente — Livro Impresso + PDF',
    subtitle: 'Para segurar nas mãos, guardar na estante e virar lembrança de família.',
    priceLabel: 'R$ 119',
    deliveryLabel: 'Produção + envio sob encomenda',
    image: '/images/livros/luiza-1-aninho/05-festa-1-aninho.jpg',
    features: [
      'Livro colorido de 16 páginas impresso em papel encorpado',
      'Versão digital em PDF inclusa de brinde',
      'Espaço físico para colar a foto da lembrancinha',
      '2 páginas de colorir impressas no final',
    ],
  },
  {
    id: 'pack-combo-elisarte',
    productType: 'combo_livro_boneca',
    formatType: 'combo_especial',
    badge: 'Exclusivo ElisArte',
    title: 'Pack Afeto Completo — Livro + Bonequinha',
    subtitle: 'O encontro mágico entre a história ilustrada e o artesanato feito à mão.',
    priceLabel: 'Sob consulta',
    deliveryLabel: 'Feito à mão sob encomenda',
    image: '/images/livros/exemplo-combo-carinho.jpg',
    features: [
      'Livro personalizado de 16 páginas (Impresso + Digital PDF)',
      'Bonequinha ou bonequinho de pano artesanal inspirado na história',
      'Embalagem afetiva pronta para presentear',
      'Acompanhamento de criação pelo WhatsApp',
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
    image: '/images/galeria-hd/trabalho-boneca-pijama-hd.jpg',
    description: 'Peça artesanal costurada à mão com tecidos macios, pensada para acompanhar a infância inteira.',
  },
  {
    id: 'boneca-bailarina',
    title: 'Boneca Bailarina Personalizada',
    category: 'Bonecas de Pano',
    image: '/images/galeria-hd/trabalho-boneca-bailarina-hd.jpg',
    description: 'Detalhes delicados inspirados no jeitinho único da criança presenteada.',
  },
  {
    id: 'boneca-julia',
    title: 'Boneca Julia Sob Encomenda',
    category: 'Bonecas de Pano',
    image: '/images/galeria-hd/trabalho-boneca-julia-hd.jpg',
    description: 'Personalização de cabelo, roupinha e expressão feitos com carinho.',
  },
  {
    id: 'feltro-davi',
    title: 'Personagem em Feltro — Davi',
    category: 'Feltro',
    image: '/images/galeria-hd/trabalho-feltro-davi-hd.jpg',
    description: 'Modelagem artesanal em feltro ideal para decoração infantil e presentes.',
  },
  {
    id: 'cenografia-cordel',
    title: 'Cenografia Cultural — Cordel',
    category: 'Cenografia',
    image: '/images/galeria-hd/trabalho-cenografia-cordel-hd.jpg',
    description: 'Criação artística temática para eventos escolares e apresentações.',
  },
  {
    id: 'cenografia-igreja',
    title: 'Cenografia Temática',
    category: 'Cenografia',
    image: '/images/galeria-hd/trabalho-cenografia-igreja-hd.jpg',
    description: 'Ambientação completa com recortes, pintura e composição visual.',
  },
  {
    id: 'pintura-parede',
    title: 'Pintura Mural Artística',
    category: 'Pintura Artística',
    image: '/images/galeria-hd/trabalho-pintura-parede-hd.jpg',
    description: 'Ampliação de desenhos e pintura manual para quartos e espaços pedagógicos.',
  },
  {
    id: 'pintura-gumball',
    title: 'Ilustração e Pintura — Gumball',
    category: 'Pintura Artística',
    image: '/images/galeria-hd/trabalho-pintura-gumball-hd.jpg',
    description: 'Cores vibrantes e traço fiel feitos sob encomenda.',
  },
  {
    id: 'pintura-coragem',
    title: 'Pintura Artística — Coragem',
    category: 'Pintura Artística',
    image: '/images/galeria-hd/trabalho-pintura-coragem-hd.jpg',
    description: 'Desenho ampliado e pintura cheia de personalidade.',
  },
  {
    id: 'pintura-billy-mandy',
    title: 'Pintura Temática Personalizada',
    category: 'Pintura Artística',
    image: '/images/galeria-hd/trabalho-pintura-billy-mandy-hd.jpg',
    description: 'Arte sob medida para fãs de animação e decoração criativa.',
  },
  {
    id: 'pintura-simpsons-addams',
    title: 'Arte Mural Temática',
    category: 'Pintura Artística',
    image: '/images/galeria-hd/trabalho-pintura-simpsons-addams-hd.jpg',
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
