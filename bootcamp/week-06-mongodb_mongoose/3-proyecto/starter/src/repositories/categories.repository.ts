import mongoose from 'mongoose';
import { Category } from '../models/category.model';
import { AppError } from '../errors/AppError';
import type { CreateCategoryDto, UpdateCategoryDto } from '../schemas/category.schema';

export async function findAll() {
  return Category.find().sort({ name: 1 }).lean();
}

export async function findById(id: string) {
  try {
    const doc = await Category.findById(id).lean();
    if (!doc) throw new AppError(404, 'Categoría no encontrada');
    return doc;
  } catch (err) {
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID de categoría inválido');
    }
    throw err;
  }
}

export async function create(dto: CreateCategoryDto) {
  try {
    const doc = await Category.create(dto);
    return doc.toJSON();
  } catch (err) {
    if (isMongoError11000(err)) {
      throw new AppError(409, 'Ya existe una categoría con ese nombre');
    }
    throw err;
  }
}

export async function update(id: string, dto: UpdateCategoryDto) {
  try {
    const doc = await Category.findByIdAndUpdate(id, dto, { returnDocument: 'after', runValidators: true });
    if (!doc) throw new AppError(404, 'Categoría no encontrada');
    return doc.toJSON();
  } catch (err) {
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID de categoría inválido');
    }
    if (isMongoError11000(err)) {
      throw new AppError(409, 'Ya existe una categoría con ese nombre');
    }
    throw err;
  }
}

export async function remove(id: string) {
  try {
    const doc = await Category.findByIdAndDelete(id);
    if (!doc) throw new AppError(404, 'Categoría no encontrada');
  } catch (err) {
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID de categoría inválido');
    }
    throw err;
  }
}

function isMongoError11000(err: unknown): err is { code: number } {
  return typeof err === 'object' && err !== null && 'code' in err && (err as { code: number }).code === 11000;
}
