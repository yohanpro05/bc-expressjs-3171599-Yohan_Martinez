import mongoose from 'mongoose';
import { ProductModel, IProduct } from '../models/product.model';
import { CreateProductDto, UpdateProductDto } from '../schemas/product.schema';
import { AppError } from '../errors/AppError';

export async function findAll(): Promise<IProduct[]> {
  return ProductModel.find().sort({ name: 1 });
}

export async function findById(id: string): Promise<IProduct | null> {
  try {
    return await ProductModel.findById(id);
  } catch (err) {
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, 'ID de producto inválido');
    }
    throw err;
  }
}

export async function create(data: CreateProductDto & { createdBy: string }): Promise<IProduct> {
  try {
    return await ProductModel.create(data);
  } catch (err) {
    if (isMongoError11000(err)) {
      throw new AppError(409, 'El SKU ya existe');
    }
    throw err;
  }
}

export async function updateById(id: string, data: UpdateProductDto): Promise<IProduct | null> {
  try {
    return await ProductModel.findByIdAndUpdate(id, data, { returnDocument: 'after', runValidators: true });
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

export async function deleteById(id: string): Promise<boolean> {
  try {
    const doc = await ProductModel.findByIdAndDelete(id);
    return doc !== null;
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
