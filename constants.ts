
import { Category, POI } from './types';

export const VIANA_POIS: POI[] = [
  // 11.1. VILA TURÍSTICA E DE LASER
  {
    id: 'kds',
    name: 'Vila do KDS',
    category: Category.TURISMO,
    description: 'Um refúgio de paz e lazer em Viana, ideal para famílias com piscinas e áreas verdes.',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800',
    lat: -8.9045, lng: 13.3650,
    tags: ['Lazer', 'Familiar', 'Piscina']
  },
  {
    id: 'millenium',
    name: 'Centro Turístico Millenium',
    category: Category.TURISMO,
    description: 'Espaço moderno para eventos e descontração, conhecido pela sua hospitalidade.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    lat: -8.9100, lng: 13.3700,
    tags: ['Turismo', 'Eventos']
  },
  {
    id: 'dreamspace',
    name: 'Dream Space',
    category: Category.TURISMO,
    description: 'Centro de entretenimento de referência com foco em atividades infantis e lazer familiar.',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=800',
    lat: -8.9150, lng: 13.3800,
    tags: ['Diversão', 'Crianças', 'Parque']
  },

  // 11.2. CENTROS CULTURAIS
  {
    id: 'casajuventude',
    name: 'Casa da Juventude',
    category: Category.CULTURA,
    description: 'O pulsar da juventude de Viana, com cursos, oficinas e apresentações artísticas.',
    image: 'https://images.unsplash.com/photo-1524311583145-d5593bd3502a?auto=format&fit=crop&q=80&w=800',
    lat: -8.9200, lng: 13.3600,
    tags: ['Cultura', 'Educação']
  },
  {
    id: 'galeriaviana',
    name: 'Galeria de Viana',
    category: Category.CULTURA,
    description: 'Espaço expositivo que valoriza os artistas locais e a arte contemporânea angolana.',
    image: 'https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&q=80&w=800',
    lat: -8.9220, lng: 13.3650,
    tags: ['Arte', 'Exposições']
  },
  {
    id: 'casaviana',
    name: 'Casa Viana',
    category: Category.CULTURA,
    description: 'Património e história de Viana reunidos num espaço de preservação da memória.',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800',
    lat: -8.9250, lng: 13.3700,
    tags: ['História', 'Memória']
  },

  // 11.3. HOTÉIS E HOSPEDAGEM
  {
    id: 'hotelmariuska',
    name: 'Hotel Mariuska',
    category: Category.HOSPEDAGEM,
    description: 'Conforto e elegância para visitantes de negócios ou lazer em Viana.',
    image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&q=80&w=800',
    lat: -8.9300, lng: 13.3500,
    tags: ['Executivo', 'Conforto']
  },
  {
    id: 'estrelaviana',
    name: 'Estrela de Viana',
    category: Category.HOSPEDAGEM,
    description: 'Localização estratégica com serviço acolhedor e familiar.',
    image: 'https://images.unsplash.com/photo-1551882547-ff43c6382b24?auto=format&fit=crop&q=80&w=800',
    lat: -8.9350, lng: 13.3550,
    tags: ['Estadia', 'Centro']
  },
  {
    id: 'hotelkizomba',
    name: 'Hotel Kizomba',
    category: Category.HOSPEDAGEM,
    description: 'O ritmo de Angola refletido na hospitalidade e ambiente do hotel.',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    lat: -8.9400, lng: 13.3600,
    tags: ['Alegria', 'Turismo']
  },
  {
    id: 'hotelmaioral',
    name: 'Hotel Maioral',
    category: Category.HOSPEDAGEM,
    description: 'Referência em hospedagem de qualidade com foco no cliente corporativo.',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800',
    lat: -8.9450, lng: 13.3650,
    tags: ['Corporate', 'Business']
  },
  {
    id: 'hotelhorizonte',
    name: 'Hotel Horizonte',
    category: Category.HOSPEDAGEM,
    description: 'Vistas deslumbrantes e serviço de primeira classe.',
    image: 'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&q=80&w=800',
    lat: -8.9500, lng: 13.3700,
    tags: ['Panorâmico', 'Elite']
  },

  // 11.4. RESTAURANTES
  {
    id: 'bekkos',
    name: 'Bekkos Vila',
    category: Category.GASTRONOMIA,
    description: 'Sofisticação e sabores autênticos num ambiente reservado.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    lat: -8.9550, lng: 13.3800,
    tags: ['Gourmet', 'Vinho']
  },
  {
    id: 'jardimviana',
    name: 'Jardim de Viana',
    category: Category.GASTRONOMIA,
    description: 'Refeições ao ar livre em comunhão com a natureza.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800',
    lat: -8.9600, lng: 13.3900,
    tags: ['Jardim', 'Frescura']
  },
  {
    id: 'capitaobob',
    name: 'Capitão Bob',
    category: Category.GASTRONOMIA,
    description: 'Especialidades do mar e grelhados com o tempero da casa.',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800',
    lat: -8.9620, lng: 13.3950,
    tags: ['Marisco', 'Grelhados']
  },
  {
    id: 'patioviana',
    name: 'Pátio de Viana',
    category: Category.GASTRONOMIA,
    description: 'Um espaço rústico e acolhedor para reunir amigos.',
    image: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?auto=format&fit=crop&q=80&w=800',
    lat: -8.9650, lng: 13.3850,
    tags: ['Social', 'Rústico']
  },
  {
    id: 'pilates',
    name: 'Pilates',
    category: Category.GASTRONOMIA,
    description: 'Culinária saudável e equilibrada para o seu bem-estar.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800',
    lat: -8.9680, lng: 13.3750,
    tags: ['Saudável', 'Fit']
  },
  {
    id: 'espacobanda',
    name: 'Espaço da Banda',
    category: Category.GASTRONOMIA,
    description: 'A verdadeira comida angolana com música ao vivo.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800',
    lat: -8.9700, lng: 13.3700,
    tags: ['Música', 'Tradicional']
  },
  {
    id: 'terraco',
    name: 'Terraço',
    category: Category.GASTRONOMIA,
    description: 'Pôr do sol incrível acompanhado de ótimos cocktails.',
    image: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=800',
    lat: -8.9720, lng: 13.3650,
    tags: ['Vista', 'Cocktails']
  },
  {
    id: 'finusbar',
    name: 'Finus Bar',
    category: Category.GASTRONOMIA,
    description: 'O ponto de encontro ideal para um "after-work" descontraído.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800',
    lat: -8.9740, lng: 13.3600,
    tags: ['Bar', 'Noite']
  },
  {
    id: 'twentyseven',
    name: 'Twenty Seven',
    category: Category.GASTRONOMIA,
    description: 'Modernidade e fusão gastronómica no coração industrial.',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800',
    lat: -8.9760, lng: 13.3550,
    tags: ['Moderno', 'Fusão']
  },
  {
    id: '32nabrasa',
    name: '32 na Brasa',
    category: Category.GASTRONOMIA,
    description: 'Mestres do churrasco e do convívio angolano.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
    lat: -8.9780, lng: 13.3500,
    tags: ['Churrasco', 'Fogo']
  },
  {
    id: 'kikuxi',
    name: 'Kikuxi Villas Club',
    category: Category.GASTRONOMIA,
    description: 'Exclusividade e lazer de luxo na zona nobre de Viana.',
    image: 'https://images.unsplash.com/photo-1473091534298-04dcbce3278c?auto=format&fit=crop&q=80&w=800',
    lat: -8.9800, lng: 13.3450,
    tags: ['Luxo', 'Villas']
  },
  {
    id: 'alentejano',
    name: 'Restaurante Alentejano',
    category: Category.GASTRONOMIA,
    description: 'Sabores de Portugal com um toque angolano.',
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&q=80&w=800',
    lat: -8.9820, lng: 13.3400,
    tags: ['Português', 'Clássico']
  },
  {
    id: 'saboreste',
    name: 'Sabores da Té',
    category: Category.GASTRONOMIA,
    description: 'Comida caseira feita com amor e tradição.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800',
    lat: -8.9840, lng: 13.3350,
    tags: ['Caseiro', 'Típico']
  },
  {
    id: 'kfc',
    name: 'KFC Viana',
    category: Category.GASTRONOMIA,
    description: 'A conveniência do frango frito mais famoso do mundo.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    lat: -8.9860, lng: 13.3300,
    tags: ['Fast Food', 'Rápido']
  }
];
