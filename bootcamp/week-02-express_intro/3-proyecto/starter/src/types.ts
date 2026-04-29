// src/types.ts
export interface Item {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  categoryId: string;
}

export type CreateItemDto = Omit<Item, 'id'>;
export type UpdateItemDto = Partial<CreateItemDto>;