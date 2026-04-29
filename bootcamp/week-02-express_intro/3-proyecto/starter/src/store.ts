// src/store.ts
import type { Item, CreateItemDto, UpdateItemDto } from './types.js';

let items: Item[] = [
  {
    id: 1,
    name: 'Martillo 16oz',
    description: 'Martillo de carpintero con mango de fibra de vidrio',
    price: 35000,
    stock: 20,
    categoryId: 'herramientas',
  },
  {
    id: 2,
    name: 'Tornillo 3/8" x 2"',
    description: 'Tornillo hexagonal galvanizado, caja x50',
    price: 12000,
    stock: 150,
    categoryId: 'tornilleria',
  },
  {
    id: 3,
    name: 'Llave inglesa 12"',
    description: 'Llave ajustable de acero cromo-vanadio',
    price: 48000,
    stock: 10,
    categoryId: 'herramientas',
  },
];

let nextId = items.length + 1;

export function getAll(): Item[] {
  return items;
}

export function getById(id: number): Item | undefined {
  return items.find((item) => item.id === id);
}

export function create(data: CreateItemDto): Item {
  const newItem: Item = { id: nextId++, ...data };
  items.push(newItem);
  return newItem;
}

export function update(id: number, data: UpdateItemDto): Item | undefined {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return undefined;
  items[index] = { ...items[index], ...data };
  return items[index];
}

export function remove(id: number): boolean {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return false;
  items.splice(index, 1);
  return true;
}