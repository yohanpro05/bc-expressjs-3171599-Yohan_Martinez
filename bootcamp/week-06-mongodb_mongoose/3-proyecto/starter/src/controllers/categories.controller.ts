import { Request, Response, NextFunction } from 'express';
import * as service from '../services/categories.service';
import {
  createCategorySchema,
  updateCategorySchema,
} from '../schemas/category.schema';
import { objectIdSchema } from '../schemas/product.schema';

export async function getAll(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const items = await service.getAll();
    res.json(items);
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
    const parsed = createCategorySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.flatten() });
      return;
    }
    const item = await service.createCategory(parsed.data);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = objectIdSchema.parse(req.params['id']);
    const parsed = updateCategorySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.flatten() });
      return;
    }
    const item = await service.updateCategory(id, parsed.data);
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
    await service.deleteCategory(id);
    res.status(204).send();
  } catch (err) {
    if (err instanceof Error && err.name === 'ZodError') {
      res.status(400).json({ message: 'ID inválido' });
      return;
    }
    next(err);
  }
}
