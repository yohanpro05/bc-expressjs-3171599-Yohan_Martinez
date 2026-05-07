// ============================================
// ROUTES — Mapeo de URLs a controllers
// ============================================
// Las rutas solo conectan: URL + Método HTTP → función del controller
// No deben contener lógica ni acceder a servicios directamente.

import { Router } from 'express';
import * as controller from '../controllers/products.controller.js';

export const productsRouter = Router();

// TODO: Registrar los 5 endpoints del CRUD
productsRouter.get('/', controller.getAll);
productsRouter.get('/:id', controller.getById);
productsRouter.post('/', controller.create);
productsRouter.put('/:id', controller.update);
productsRouter.delete('/:id', controller.remove);
