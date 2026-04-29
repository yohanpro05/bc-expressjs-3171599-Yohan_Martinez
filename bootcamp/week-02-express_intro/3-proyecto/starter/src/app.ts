import express from 'express';
import type { Application, Request, Response, NextFunction } from 'express';
import { itemsRouter } from './routes/items.routes.js';

export function createApp(): Application {
  const app = express();

  app.use(express.json());

  app.use((req: Request, _res: Response, next: NextFunction) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
  });

  app.get('/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', domain: 'ferreteria-yohan' });
  });

  app.use('/api/v1/items', itemsRouter);

  app.use((_req: Request, res: Response) => {
    res.status(404).json({
      error: 'Ruta no encontrada',
      message: 'Verifica que estés usando /api/v1/items',
    });
  });

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Error no controlado:', err.stack);
    res.status(500).json({ error: 'Error interno del servidor de ferretería' });
  });

  return app;
}