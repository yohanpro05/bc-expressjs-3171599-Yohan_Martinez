import express from 'express';
import type { Application, Request, Response, NextFunction } from 'express';
import { itemsRouter } from './routes/items.routes.js';

export function createApp(): Application {
  const app = express();

  // 1. express.json() — Fundamental para que funcionen los POST 
  app.use(express.json());

  // 2. Logger personalizado 
  app.use((req: Request, _res: Response, next: NextFunction) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
  });

  // 3. Health check — Para saber si el contenedor de Docker está vivo
  app.get('/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', domain: 'ferreteria-yohan' });
  });

  // 4. Rutas del recurso principal (Tus productos de ferretería)
  // Nota: Ahora la URL será http://localhost:3000/api/v1/items
  app.use('/api/v1/items', itemsRouter);

  // 5. Handler para rutas no encontradas (404)
  app.use((_req: Request, res: Response) => {
    res.status(404).json({ 
        error: 'Ruta no encontrada',
        message: 'Verifica que estés usando /api/v1/items'
    });
  });

  // 6. Error handler global — El último eslabón de la cadena
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Error no controlado:', err.stack);
    res.status(500).json({ error: 'Error interno del servidor de ferretería' });
  });

  return app;
}