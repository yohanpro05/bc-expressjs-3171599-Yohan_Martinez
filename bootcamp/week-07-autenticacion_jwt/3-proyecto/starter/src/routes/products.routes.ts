import { Router } from 'express';
import * as productsController from '../controllers/products.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.use(authMiddleware);

router.get('/', productsController.getAll);
router.get('/:id', productsController.getById);
router.post('/', productsController.create);
router.patch('/:id', productsController.update);
router.delete('/:id', productsController.remove);

export default router;
