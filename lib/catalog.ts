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
    title: '[Nome] e as Aventuras com [Pet]',
    body: 'Era uma vez uma amizade tão bonita que merecia virar livro! Criado com carinho especialmente para [Nome], com dedicatória da família.',
    pedagogicalNote: 'Capa personalizada em aquarela com o nome, a carinha da criança e seu melhor amigo pet.',
    image: '/images/livros/exemplo-capa-pet.jpg',
    imageAlt: 'Exemplo de capa ilustrada em aquarela de criança abraçada ao seu cachorrinho no jardim',
    isCover: true,
  },
  {
    pageNumber: 2,
    title: 'Sonhando Olhando para as Nuvens',
    body: 'Numa tarde dourada, [Nome] se deitou bem juntinho de [Pet] no gramado macio. Olhando para as nuvens, imaginaram castelos, estrelas e mil viagens juntos.',
    pedagogicalNote: 'Estimula a imaginação criativa, o vínculo afetivo e o gosto pela leitura compartilhada.',
    image: '/images/livros/hero-era-uma-vez.jpg',
    imageAlt: 'Ilustração em aquarela de criança deitada sobre seu pet olhando para as nuvens no céu dourado',
  },
  {
    pageNumber: 3,
    title: 'O Jardim das Pegadas Mágicas',
    body: 'Seguindo pegadinhas brilhantes entre as flores, [Nome] e [Pet] descobriram que a coragem fica bem maior quando caminhamos ao lado de quem amamos.',
    pedagogicalNote: 'Desenvolve autoconfiança, curiosidade e vocabulário emocional na primeira infância.',
    image: '/images/livros/exemplo-pagina-jardim.jpg',
    imageAlt: 'Ilustração em aquarela de criança e cachorrinho seguindo pegadas douradas em um jardim mágico',
  },
  {
    pageNumber: 4,
    title: 'Um Abraço que Atravessa o Tempo',
    body: 'Entre brincadeiras, histórias e carinho, [Nome] aprendeu que cuidar de [Pet] todos os dias é uma das formas mais bonitas de amar.',
    pedagogicalNote: 'Trabalha empatia, cuidado responsável com animais e senso de pertencimento.',
    image: '/images/livros/exemplo-combo-carinho.jpg',
    imageAlt: 'Cena afetuosa ilustrada de carinho e brincadeira na infância',
  },
  {
    pageNumber: 5,
    title: 'Bônus: Páginas Exclusivas para Colorir!',
    body: 'Ao final da história, [Nome] ganha páginas em traço limpo para pintar com lápis de cor e giz de cera, soltando toda a criatividade!',
    pedagogicalNote: 'Exercita coordenação motora fina, concentração e autonomia artística.',
    image: '/images/livros/exemplo-pagina-colorir.svg',
    imageAlt: 'Exemplo de página para colorir em traço preto e branco de criança abraçando seu cachorrinho',
    isColoring: true,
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

export const BOOK_EXAMPLES_SHOWCASE: BookExampleShowcase[] = [
  {
    id: 'ex-capa',
    tag: 'Exemplo de Capa',
    title: 'Capa Personalizada em Aquarela',
    caption: 'A criança e o pet estampam a capa com o nome em destaque e dedicatória especial.',
    image: '/images/livros/exemplo-capa-pet.jpg',
    isCover: true,
  },
  {
    id: 'ex-jardim',
    tag: 'Página Ilustrada',
    title: 'Cenários Encantadores',
    caption: 'Ilustrações suaves em estilo livro infantil clássico, pensadas para encantar cada leitura.',
    image: '/images/livros/exemplo-pagina-jardim.jpg',
  },
  {
    id: 'ex-nuvens',
    tag: 'Página de Abertura',
    title: 'Clima "Era uma vez..."',
    caption: 'Histórias com olhar pedagógico que acolhem emoções, imaginação e amor pelos animais.',
    image: '/images/livros/hero-era-uma-vez.jpg',
  },
  {
    id: 'ex-colorir',
    tag: 'Bônus Pedagógico',
    title: 'Páginas Prontas para Colorir',
    caption: 'Desenhos limpos em preto e branco com os personagens da história para a criança pintar.',
    image: '/images/livros/exemplo-pagina-colorir.svg',
    isColoring: true,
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
    title: 'Pack Digital — Melhor Amigo Pet',
    subtitle: 'Ideal para receber rapidinho e ler no tablet ou imprimir em casa.',
    priceLabel: 'R$ 59',
    deliveryLabel: 'Entrega em 24h a 48h',
    image: '/images/livros/exemplo-capa-pet.jpg',
    features: [
      '12 páginas ilustradas com a criança e seu pet',
      'Dedicatória personalizada na abertura',
      'PDF em alta resolução (celular + impressão)',
      'Bônus: 2 páginas exclusivas para colorir',
    ],
  },
  {
    id: 'pack-colecao',
    productType: 'livro_pet',
    formatType: 'digital_pdf',
    badge: 'Melhor custo-benefício',
    title: 'Pack Coleção — 3 Histórias Ilustradas',
    subtitle: 'Três aventuras completas para acompanhar diferentes momentos da infância.',
    priceLabel: 'R$ 139',
    deliveryLabel: 'Entrega digital em até 72h',
    image: '/images/livros/hero-era-uma-vez.jpg',
    highlight: true,
    features: [
      '3 livros personalizados: Melhor Amigo Pet, Jardim Mágico e Hora de Dormir',
      'Dedicatórias exclusivas em cada volume',
      'Caderno bônus com 6 páginas para colorir',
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
    image: '/images/livros/exemplo-pagina-jardim.jpg',
    features: [
      'Livro colorido impresso em papel encorpado',
      'Versão digital em PDF inclusa de brinde',
      'Dedicatória assinada por quem presenteia',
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
      'Livro personalizado (Impresso + Digital PDF)',
      'Bonequinha ou bonequinho de pano artesanal da história',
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
    id: 'pano-feltro',
    title: 'Coleção Pano & Feltro',
    category: 'Feltro',
    image: '/images/galeria-hd/portfolio-pano-feltro-hd.jpg',
    description: 'Peças lúdicas para quarto infantil, pedagogia e contação de histórias.',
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
