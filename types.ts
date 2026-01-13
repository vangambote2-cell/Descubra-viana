
export enum Category {
  TURISMO = 'Vila Turística e Lazer',
  CULTURA = 'Centros Culturais',
  HOSPEDAGEM = 'Hotéis e Hospedagem',
  GASTRONOMIA = 'Restaurantes e Bares'
}

export interface POI {
  id: string;
  name: string;
  category: Category;
  description: string;
  image: string;
  lat: number;
  lng: number;
  tags: string[];
}

export interface NavigationItem {
  label: string;
  hash: string;
  icon: string;
}
