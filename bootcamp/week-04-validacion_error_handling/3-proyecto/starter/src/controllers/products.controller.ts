// ============================================
// CONTROLLER — delgado, maneja req/res, llama service
// ============================================
import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import * as service from '../services/products.service.js';
import {
  createProductSchema,
  updateProductSchema,
  idParamSchema,
  CreateProductDto,
  UpdateProductDto,
} from '../schemas/products.schema.js';

function formatIssues(error: z.ZodError): Array<{ field: string; message: string }> {
  return error.issues.map((issue) => ({
    field: issue.path.join('.') || 'id',
    message: issue.message,
  }));
}

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = Number(req.query['page']) || 1;
    const limit = Number(req.query['limit']) || 10;
    const result = await service.findAll({ page, limit });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsedId = idParamSchema.safeParse(req.params['id']);
    if (!parsedId.success) {
      res.status(400).json({
        error: 'Validation Error',
        message: 'El ID de la URL es inválido',
        issues: formatIssues(parsedId.error),
      });
      return;
    }
    
    const product = await service.findById(parsedId.data);
    res.json({ data: product });
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = createProductSchema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({
        error: 'Validation Error',
        message: 'Datos de producto inválidos',
        issues: formatIssues(result.error),
      });
      return;
    }
    
    const dto: CreateProductDto = result.data;
    const product = await service.create(dto);
    res.status(201).json({ data: product });
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsedId = idParamSchema.safeParse(req.params['id']);
    if (!parsedId.success) {
      res.status(400).json({
        error: 'Validation Error',
        message: 'El ID proporcionado es inválido',
        issues: formatIssues(parsedId.error),
      });
      return;
    }
    
    const result = updateProductSchema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({
        error: 'Validation Error',
        message: 'Datos de actualización inválidos',
        issues: formatIssues(result.error),
      });
      return;
    }
    
    const dto: UpdateProductDto = result.data;
    const product = await service.update(parsedId.data, dto);
    res.json({ data: product });
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsedId = idParamSchema.safeParse(req.params['id']);
    if (!parsedId.success) {
      res.status(400).json({
        error: 'Validation Error',
        message: 'El ID proporcionado es inválido',
        issues: formatIssues(parsedId.error),
      });
      return;
    }
    
    await service.remove(parsedId.data);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}