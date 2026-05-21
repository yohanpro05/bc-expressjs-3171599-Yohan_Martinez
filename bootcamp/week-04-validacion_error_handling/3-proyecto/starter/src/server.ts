// ============================================
// SERVER — Bootstrap de la aplicación
// ============================================
import app from './app.js';
import { logger } from './config/logger.js';

const PORT = process.env['PORT'] ? Number(process.env['PORT']) : 3000;

app.listen(PORT, () => {
  logger.info(`Server bootstrapping completed successfully`);
  logger.info(`Ferretería API running on http://localhost:${PORT}/api/v1/products`);
  logger.info(`Health check gateway available at http://localhost:${PORT}/health`);
});