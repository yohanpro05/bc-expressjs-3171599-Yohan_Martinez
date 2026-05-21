// ============================================
// APP — configuración de Express
// ============================================
import express from 'express';
import { morganMiddleware } from './config/logger.js';
import productsRouter from './routes/products.routes.js';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

// 1. Registrar middlewares generales de infraestructura
app.use(express.json());
app.use(morganMiddleware);

// Monitoreo básico
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// 2. Enrutamiento del dominio adaptado
app.use('/api/v1/products', productsRouter);

// 3. Interceptor Fallback de Rutas Inexistentes (404)
app.use(notFound);

// 4. Capturador central y terminal de excepciones (Error Handler)
app.use(errorHandler);

export default app;