// ============================================
// TYPES — Dominio: Ferretería (Products)
// ============================================

export interface Product {
  id: number;
  name: string;       
  description: string; 
  price: number;
  stock: number;
  category: 'herramientas' | 'pinturas' | 'electricidad' | 'plomeria';
  active: boolean;
  createdAt: string; // Almacenado como ISOString para consistencia
}

// Tipos de respuesta genéricos 
export interface SingleResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ValidationErrorResponse {
  error: string;
  message: string;
  issues: Array<{ field: string; message: string }>;
}

export interface ErrorResponse {
  error: string;
  message: string;
  stack?: string;
}