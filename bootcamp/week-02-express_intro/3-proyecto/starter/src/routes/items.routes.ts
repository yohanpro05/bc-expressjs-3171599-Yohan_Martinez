// src/routes/items.routes.ts
import { Router, Request, Response } from 'express';
import * as store from '../store.js';

export const itemsRouter = Router();

// GET /items — Listar todos
itemsRouter.get('/', (_req: Request, res: Response) => {
  res.json(store.getAll());
});

// GET /items/:id — Obtener uno
itemsRouter.get('/:id', (req: Request, res: Response) => {
  const product = store.getById(Number(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  res.json(product);
});

// POST /items — Crear
itemsRouter.post('/', (req: Request, res: Response) => {
  const newProduct = store.create(req.body);
  res.status(201).json(newProduct);
});

// PUT /items/:id — Actualizar
itemsRouter.put('/:id', (req: Request, res: Response) => {
  const updated = store.update(Number(req.params.id), req.body);
  if (!updated) {
    return res.status(404).json({ error: 'No se pudo actualizar: producto no encontrado' });
  }
  res.json(updated);
});

// DELETE /items/:id — Eliminar
itemsRouter.delete('/:id', (req: Request, res: Response) => {
  const deleted = store.remove(Number(req.params.id));
  if (!deleted) {
    return res.status(404).json({ error: 'No se pudo eliminar: producto no encontrado' });
  }
  res.status(204).send();
});