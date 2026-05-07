// ============================================
// REPOSITORY — Capa de acceso a datos
// ============================================
// Reglas de esta capa:
// - Único punto de acceso al store (array, DB, archivo)
// - Todos los métodos deben ser async Promise<T>
// - Retornar copias defensivas (no la referencia interna)
// - Si no encuentra un elemento, retornar undefined
//
// TODO: Renombra "Item" por el modelo de tu dominio
// TODO: Agrega datos iniciales coherentes con tu dominio

import { Product, CreateProductDto, UpdateProductDto } from '../types.js';

const store: Product[] = [
  { id: 1, name: 'Martillo Galpón', description: 'Mango de madera 16oz', price: 25000, stock: 15, category: 'herramientas', active: true, createdAt: new Date().toISOString() },
  { id: 2, name: 'Taladro Percutor', description: '500W profesional', price: 180000, stock: 5, category: 'herramientas', active: true, createdAt: new Date().toISOString() },
  { id: 3, name: 'Pintura Blanca', description: 'Vinilo tipo 1 galón', price: 85000, stock: 20, category: 'pinturas', active: true, createdAt: new Date().toISOString() },
];
let nextId = 4;

export async function findAll(): Promise<Product[]> {
  return [...store];
}

export async function findById(id: number): Promise<Product | undefined> {
  const product = store.find((p) => p.id === id);
  return product ? { ...product } : undefined;
}

export async function create(dto: CreateProductDto): Promise<Product> {
  const newProduct: Product = { 
    id: nextId++, 
    ...dto, 
    createdAt: new Date().toISOString() 
  };
  store.push(newProduct);
  return { ...newProduct };
}

export async function update(id: number, dto: UpdateProductDto): Promise<Product | undefined> {
  const index = store.findIndex((p) => p.id === id);
  if (index === -1) return undefined;
  store[index] = { ...store[index]!, ...dto };
  return { ...store[index]! };
}

export async function remove(id: number): Promise<boolean> {
  const index = store.findIndex((p) => p.id === id);
  if (index === -1) return false;
  store.splice(index, 1);
  return true;
}
