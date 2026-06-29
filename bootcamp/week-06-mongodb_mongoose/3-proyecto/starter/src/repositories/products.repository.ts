import mongoose from 'mongoose';
import { Product } from '../models/product.model';
import { AppError } from '../errors/AppError';
import type { CreateProductDto, UpdateProductDto } from '../schemas/product.schema';

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}

export async function findAll(page: number, limit: number, search?: string): Promise<PaginatedResult<unknown>> {
  const skip = (page - 1) * limit;
  const filter = search ? { name: { $regex: search, $options: 'i' } } : {};
  const [data, total] = await Promise.all([
    Product.find(filter).populate('category').sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Product.countDocuments(filter),
  ]);
  return { data, total, page, totalPages: Math.ceil(total / limit) };
}

export async function findById(id: string) {
  try {
    const doc = await Product.findById(id).populate('category').lean();
    if (!doc) throw new AppError(404, 'Producto no encontrado');
    return doc;
  } catch (err) {
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID de producto inválido');
    }
    throw err;
  }
}

export async function create(dto: CreateProductDto) {
  try {
    const doc = await Product.create(dto);
    return doc.toJSON();
  } catch (err) {
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID de categoría inválido');
    }
    if (isMongoError11000(err)) {
      throw new AppError(409, 'El SKU ya existe');
    }
    throw err;
  }
}

export async function update(id: string, dto: UpdateProductDto) {
  try {
    const doc = await Product.findByIdAndUpdate(id, dto, { returnDocument: 'after', runValidators: true });
    if (!doc) throw new AppError(404, 'Producto no encontrado');
    return doc.toJSON();
  } catch (err) {
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID de producto inválido');
    }
    if (isMongoError11000(err)) {
      throw new AppError(409, 'El SKU ya existe');
    }
    throw err;
  }
}

export async function remove(id: string) {
  try {
    const doc = await Product.findByIdAndDelete(id);
    if (!doc) throw new AppError(404, 'Producto no encontrado');
  } catch (err) {
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID de producto inválido');
    }
    throw err;
  }
}

function isMongoError11000(err: unknown): err is { code: number } {
  return typeof err === 'object' && err !== null && 'code' in err && (err as { code: number }).code === 11000;
}
