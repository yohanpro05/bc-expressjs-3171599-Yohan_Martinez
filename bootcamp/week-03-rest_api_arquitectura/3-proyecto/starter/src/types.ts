// ============================================
// TYPES — Adapta estos tipos a tu dominio
// ============================================
// NOTA: Renombra "Item" por el recurso de tu dominio.
// Ejemplos: Book, Medicine, Member, Dish, Patient, Movie...
//
// Agrega o quita campos según las características de tu dominio.

// TODO: Renombra Item y ajusta los campos a tu dominio asignado
export interface Product {
 id: number;
  name: string;        
  description: string; 
  price: number;       
  stock: number;       
  category: string;    
  active: boolean;     // Indica si el producto está descatalogado o no
  createdAt: string;
}

// DTO para crear — sin campos auto-generados
export type CreateProductDto = Omit<Product, 'id' | 'createdAt'>;

// DTO para actualizar — todos los campos opcionales
export type UpdateProductDto = Partial<CreateProductDto>;

// Contratos de respuesta (no cambiar nombres — son genéricos)
export interface SingleResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ErrorResponse {
  error: string;
  message: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}
