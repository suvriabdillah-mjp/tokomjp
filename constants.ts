import { Category, Product, FilterType } from './types';

export const CURRENT_USER = {
  name: "Alex",
  avatar: "https://picsum.photos/id/64/100/100"
};

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Cups', slug: 'cups', iconName: 'coffee' },
  { id: '2', name: 'Thinwall', slug: 'thinwall', iconName: 'box' },
  { id: '3', name: 'Straws', slug: 'straws', iconName: 'align-justify' },
  { id: '4', name: 'Food Box', slug: 'food-box', iconName: 'package' },
  { id: '5', name: 'PET Bottles', slug: 'bottles', iconName: 'flask-conical' },
  { id: '6', name: 'Packaging', slug: 'packaging', iconName: 'shopping-bag' },
  { id: '7', name: 'Polybags', slug: 'polybags', iconName: 'layers' },
  { id: '8', name: 'Bowls', slug: 'bowls', iconName: 'circle' },
];

export const FILTERS: FilterType[] = ['All', 'Cups', 'Thinwall', 'Straws', 'Containers', 'Bottles'];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Plastic Cup 16oz',
    description: '50pcs / Clear PP',
    price: 'Rp 25.000',
    image: 'https://picsum.photos/id/111/400/400',
    badge: { text: 'Best Seller', type: 'bestseller' },
    isFavorite: false,
    category: 'Cups'
  },
  {
    id: 'p2',
    name: 'Thinwall 500ml',
    description: 'Recyclable Rectangular',
    price: 'Rp 45.000',
    image: 'https://picsum.photos/id/225/400/400',
    badge: { text: 'New Stock', type: 'new' },
    isFavorite: true,
    category: 'Thinwall'
  },
  {
    id: 'p3',
    name: 'Straws Steril',
    description: '6mm x 20cm Black',
    price: 'Rp 12.500',
    image: 'https://picsum.photos/id/43/400/400',
    isFavorite: false,
    category: 'Straws'
  },
  {
    id: 'p4',
    name: 'PET Bottle 250ml',
    description: 'Almond Shape / Clear',
    price: 'Rp 85.000',
    image: 'https://picsum.photos/id/400/400/400',
    badge: { text: 'Best Seller', type: 'bestseller' },
    isFavorite: false,
    category: 'Bottles'
  },
  {
    id: 'p5',
    name: 'Food Box Large',
    description: 'Hinged Lid White',
    price: 'Rp 55.000',
    image: 'https://picsum.photos/id/1080/400/400',
    isFavorite: false,
    category: 'Containers'
  },
  {
    id: 'p6',
    name: 'Plastic Bowl 400ml',
    description: 'Heat Resistant',
    price: 'Rp 32.000',
    image: 'https://picsum.photos/id/88/400/400',
    badge: { text: 'New Stock', type: 'new' },
    isFavorite: false,
    category: 'Bowls'
  },
  {
    id: 'p7',
    name: 'Bento Tray 4-Comp',
    description: 'Black Base / Clear Lid',
    price: 'Rp 65.000',
    image: 'https://picsum.photos/id/106/400/400',
    isFavorite: false,
    category: 'Containers'
  },
  {
    id: 'p8',
    name: 'Juice Bottle 1L',
    description: 'Thick PET Material',
    price: 'Rp 15.000',
    image: 'https://picsum.photos/id/250/400/400',
    isFavorite: true,
    category: 'Bottles'
  }
];