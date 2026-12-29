import { z } from 'zod';
import type { Product } from '../types/product';

const endpoint = 'https://fakestoreapi.com/products';

const productSchema = z.object({
  id: z.number().int(),
  title: z.string(),
  price: z.number().finite(),
  description: z.string(),
  category: z.string(),
  image: z.string(),
}) satisfies z.ZodType<Product>;

const productsSchema = z.array(productSchema);

export async function fetchProducts(signal: AbortSignal): Promise<Product[]> {
  const response = await fetch(endpoint, { signal });
  if (!response.ok) throw new Error('Product request failed');
  const data: unknown = await response.json();
  return productsSchema.parse(data);
}
