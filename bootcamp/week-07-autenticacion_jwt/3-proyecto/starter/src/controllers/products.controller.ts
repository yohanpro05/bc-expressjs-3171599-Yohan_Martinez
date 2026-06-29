import { Request, Response, NextFunction } from 'express';
import * as productsService from '../services/products.service';
import { createProductSchema, updateProductSchema } from '../schemas/product.schema';

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const items = await productsService.getAll();
    res.json(items);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const item = await productsService.getById(req.params['id']);
    res.json(item);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = createProductSchema.parse(req.body);
    const userId = req.user!.sub;
    const item = await productsService.create(parsed, userId);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = updateProductSchema.parse(req.body);
    const item = await productsService.update(req.params['id'], parsed);
    res.json(item);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await productsService.remove(req.params['id']);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
