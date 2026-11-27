export type ProductCategory =
  | 'Panetones'
  | 'Cestas'
  | 'Doces'
  | 'Café & Chocolate';

export interface MenuItem {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  weightOrUnit: string;
  description: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export const WHATSAPP_NUMBER = '5564993227288';
export const PHONE_DISPLAY = '(64) 99322-7288';
export const ADDRESS_DISPLAY =
  'Singapura Shopping - Bairro do Turista II, Caldas Novas - GO, 75696-016';
export const HOURS_DISPLAY = 'Todos os dias, 24 horas';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_chocolate_oven_1795791303785.jpg',
  alt: 'Bolinhos artesanais de chocolate quente saindo do forno na chocolateria Chocolate do Cerrado',
};

export const ABOUT_IMAGE = {
  src: '/src/assets/images/sobre_atelier_cerrado_1795791306307.jpg',
  alt: 'Mestre chocolateira temperando chocolate artesanal sobre bancada de mármore na Chocolate do Cerrado',
};

export const CATEGORIES: readonly ('Todos' | ProductCategory)[] = [
  'Todos',
  'Panetones',
  'Cestas',
  'Doces',
  'Café & Chocolate',
] as const;

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'panetone-trufado-70',
    name: 'Panetone Trufado do Cerrado',
    category: 'Panetones',
    price: 89.9,
    weightOrUnit: '750g · Fornada diária',
    description:
      'Massa de fermentação lenta com recheio generoso de ganache meio amargo e nibs de cacau torrado.',
    image: '/src/assets/images/product_panetone_artesanal_1795791304550.jpg',
    imageAlt:
      'Panetone artesanal cortado ao meio exibindo recheio cremoso de ganache de chocolate e nibs de cacau',
    featured: true,
  },
  {
    id: 'cesta-sabores-cerrado',
    name: 'Cesta Sabores de Goiás',
    category: 'Cestas',
    price: 189.0,
    weightOrUnit: '12 itens artesanais',
    description:
      'Caixa tramada à mão com barras de origem, trufas frescas e bombons embalados com laço de linho.',
    image: '/src/assets/images/product_cesta_presente_1795791312135.jpg',
    imageAlt:
      'Cesta artesanal de presente com barras de chocolate de origem, trufas e bombons com laço laranja queimado',
    featured: true,
  },
  {
    id: 'caixa-trufas-bombons',
    name: 'Caixa de Trufas & Bombons',
    category: 'Doces',
    price: 54.0,
    weightOrUnit: '8 unidades · 240g',
    description:
      'Seleção de trufas macias no cacau puro e bombons recheados com castanhas tostadas.',
    image: '/src/assets/images/product_doces_finos_1795791305378.jpg',
    imageAlt:
      'Trufas artesanais polvilhadas com cacau, castanhas picadas e bombons brilhantes em prato de cerâmica',
    featured: true,
  },
  {
    id: 'chocolate-quente-mocha',
    name: 'Chocolate Quente & Mocha',
    category: 'Café & Chocolate',
    price: 22.0,
    weightOrUnit: '240ml · Servido na hora',
    description:
      'Chocolate 70% derretido no vapor com leite cremoso ou combinado ao nosso espresso especial.',
    image: '/src/assets/images/product_cafe_chocolate_1795791306602.jpg',
    imageAlt:
      'Xícaras de cerâmica com chocolate quente fumegante e mocha acompanhadas de pedaços de chocolate meio amargo',
    featured: true,
  },
  {
    id: 'panetone-castanha-caramelo',
    name: 'Panetone Castanha & Caramelo',
    category: 'Panetones',
    price: 94.9,
    weightOrUnit: '800g · Sob encomenda ou balcão',
    description:
      'Cobertura crocante de castanhas brasileiras com recheio cremoso de caramelo salgado e chocolate ao leite.',
  },
  {
    id: 'cesta-cafe-cacau',
    name: 'Cesta Manhã no Cerrado',
    category: 'Cestas',
    price: 229.0,
    weightOrUnit: '15 itens artesanais',
    description:
      'Panetone individual, duas bebidas quentes para viagem, barras de cacau e caixa de trufas frescas.',
  },
  {
    id: 'fondant-forno',
    name: 'Fondant Quente de Forno',
    category: 'Doces',
    price: 28.0,
    weightOrUnit: 'Porção individual · Quente',
    description:
      'Bolinho assado na hora com casca macia e centro fluido de chocolate meio amargo.',
  },
  {
    id: 'espresso-barra-70',
    name: 'Espresso com Barra 70%',
    category: 'Café & Chocolate',
    price: 16.5,
    weightOrUnit: 'Espresso 60ml + Barra 25g',
    description:
      'Extração curta e aromática servida com tablete artesanal de cacau brasileiro.',
  },
];
