import { Request, Response, NextFunction } from 'express';
import * as service from '../services/products.service';
import {
  createProductSchema,
  updateProductSchema,
  objectIdSchema,
} from '../schemas/product.schema';

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = Math.max(1, Number(req.query['page']) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query['limit']) || 10));
    const search = req.query['search'] as string | undefined;
    const result = await service.getAll(page, limit, search);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = objectIdSchema.parse(req.params['id']);
    const item = await service.getById(id);
    res.json(item);
  } catch (err) {
    if (err instanceof Error && err.name === 'ZodError') {
      res.status(400).json({ message: 'ID inválido' });
      return;
    }
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = createProductSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.flatten() });
      return;
    }
    const item = await service.createProduct(parsed.data);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = objectIdSchema.parse(req.params['id']);
    const parsed = updateProductSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.flatten() });
      return;
    }
    const item = await service.updateProduct(id, parsed.data);
    res.json(item);
  } catch (err) {
    if (err instanceof Error && err.name === 'ZodError') {
      res.status(400).json({ message: 'ID inválido' });
      return;
    }
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = objectIdSchema.parse(req.params['id']);
    await service.deleteProduct(id);
    res.status(204).send();
  } catch (err) {
    if (err instanceof Error && err.name === 'ZodError') {
      res.status(400).json({ message: 'ID inválido' });
      return;
    }
    next(err);
  }
}
