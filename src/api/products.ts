import type { Product } from '../types/product';

const endpoint = 'https://fakestoreapi.com/products';

function isProduct(value: unknown): value is Product {
  if (!value || typeof value !== 'object') return false;
  const product = value as Record<string, unknown>;
  const { id, price, title, description, category, image } = product;
  return typeof id === 'number' && Number.isInteger(id) &&
    typeof price === 'number' && Number.isFinite(price) &&
    [title, description, category, image].every(field => typeof field === 'string');
}

export async function fetchProducts(signal: AbortSignal): Promise<Product[]> {
  const response = await fetch(endpoint, { signal });
  if (!response.ok) throw new Error('Product request failed');
  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every(isProduct)) {
    throw new Error('Invalid product response');
  }
  return data;
}
