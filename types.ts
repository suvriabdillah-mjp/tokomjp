export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  badge?: {
    text: string;
    type: 'new' | 'bestseller';
  };
  isFavorite: boolean;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  iconName: string; // We'll map this to an icon component or image
}

export interface User {
  name: string;
  avatar: string;
}

export type FilterType = 'All' | 'Cups' | 'Thinwall' | 'Straws' | 'Containers' | 'Bottles';