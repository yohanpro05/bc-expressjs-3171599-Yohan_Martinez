// ============================================
// SERVICE — Lógica de negocio
// ============================================
// Reglas de esta capa:
// - CERO imports de Express (sin Request, Response, NextFunction)
// - Llama al repository para acceder a datos
// - Contiene la paginación y validaciones de dominio
// - Retorna undefined cuando no encuentra; el controller maneja el 404
//
// TODO: Renombra "Item" por el modelo de tu dominio en todo el archivo

import { CreateProductDto, UpdateProductDto, Product, PaginatedResponse, PaginationParams } from '../types.js';
import * as repo from '../repositories/products.repository.js';

export async function findAll(params: PaginationParams): Promise<PaginatedResponse<Product>> {
  const { page, limit } = params;
  const all = await repo.findAll();
  
  const start = (page - 1) * limit;
  const data = all.slice(start, start + limit);
  
  return { data, total: all.length, page, limit };
}

export async function findById(id: number): Promise<Product | undefined> {
  return await repo.findById(id);
}

export async function create(dto: CreateProductDto): Promise<Product> {
  // podría validar por ejemplo, que el precio no sea negativo
  return await repo.create(dto);
}

export async function update(id: number, dto: UpdateProductDto): Promise<Product | undefined> {
  return await repo.update(id, dto);
}

export async function remove(id: number): Promise<boolean> {
  return await repo.remove(id);
}
