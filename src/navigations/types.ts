import type { Product } from '../types/product';

export type RootStackParams = {
  Home: undefined;
  ProductDetail: { product: Product };
};

export type HomeTabParams = {
  Products: undefined;
  Favorites: undefined;
};

export type OpenProduct = (product: Product) => void;
