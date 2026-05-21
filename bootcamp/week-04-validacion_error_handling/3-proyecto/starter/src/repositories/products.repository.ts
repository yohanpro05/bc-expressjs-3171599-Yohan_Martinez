// ============================================
// REPOSITORY — capa de acceso a datos (Ferretería)
// ============================================
import { Product } from '../types.js';

export type CreateProductRepoDto = Omit<Product, 'id' | 'createdAt'>;
export type UpdateProductRepoDto = Partial<CreateProductRepoDto>;

let products: Product[] = [
  { id: 1, name: 'Martillo Galpón', description: 'Mango de madera de alta resistencia 16oz', price: 25000, stock: 15, category: 'herramientas', active: true, createdAt: new Date().toISOString() },
  { id: 2, name: 'Taladro Percutor', description: 'Mandril de 1/2 pulgada 500W profesional', price: 180000, stock: 5, category: 'herramientas', active: true, createdAt: new Date().toISOString() },
  { id: 3, name: 'Pintura Blanca Galón', description: 'Vinilo acrílico tipo 1 lavable', price: 85000, stock: 20, category: 'pinturas', active: true, createdAt: new Date().toISOString() },
];

let nextId = 4;

export async function findAll(): Promise<Product[]> {
  return products.map(p => ({ ...p }));
}

export async function findById(id: number): Promise<Product | undefined> {
  const product = products.find((p) => p.id === id);
  return product ? { ...product } : undefined;
}

export async function create(dto: CreateProductRepoDto): Promise<Product> {
  const newProduct: Product = { 
    id: nextId++, 
    ...dto, 
    createdAt: new Date().toISOString() 
  };
  products.push(newProduct);
  return { ...newProduct };
}

export async function update(id: number, dto: UpdateProductRepoDto): Promise<Product | undefined> {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return undefined;
  products[index] = { ...products[index]!, ...dto };
  return { ...products[index]! };
}

export async function remove(id: number): Promise<boolean> {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  return true;
}