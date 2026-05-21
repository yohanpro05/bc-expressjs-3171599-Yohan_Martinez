// ============================================
// SERVICE — lógica de negocio (Ferretería)
// ============================================
import { Product, PaginatedResponse } from '../types.js';
import * as repo from '../repositories/products.repository.js';
import { AppError } from '../errors/AppError.js';

interface FindAllOptions {
  page: number;
  limit: number;
}

export async function findAll(opts: FindAllOptions): Promise<PaginatedResponse<Product>> {
  const { page, limit } = opts;
  const all = await repo.findAll();
  
  const start = (page - 1) * limit;
  const data = all.slice(start, start + limit);
  return { data, total: all.length, page, limit };
}

export async function findById(id: number): Promise<Product> {
  const product = await repo.findById(id);
  if (!product) {
    throw new AppError(404, `El producto con ID ${id} no existe en el inventario`);
  }
  return product;
}

export async function create(dto: repo.CreateProductRepoDto): Promise<Product> {
  // Validación opcional de duplicación de nombres de herramientas
  const all = await repo.findAll();
  const nameExists = all.some(p => p.name.toLowerCase() === dto.name.toLowerCase());
  if (nameExists) {
    throw new AppError(409, `Ya existe un producto registrado bajo el nombre: ${dto.name}`);
  }

  return repo.create(dto);
}

export async function update(id: number, dto: repo.UpdateProductRepoDto): Promise<Product> {
  const exists = await repo.findById(id);
  if (!exists) {
    throw new AppError(404, `No se puede actualizar; el producto con ID ${id} no existe`);
  }
  
  const updated = await repo.update(id, dto);
  return updated!;
}

export async function remove(id: number): Promise<void> {
  const exists = await repo.findById(id);
  if (!exists) {
    throw new AppError(404, `No se puede eliminar; el producto con ID ${id} no existe`);
  }
  await repo.remove(id);
}