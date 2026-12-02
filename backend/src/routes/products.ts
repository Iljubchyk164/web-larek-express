import { Router } from 'express';
import {
  createProduct, deleteProduct, getAllProducts, updateProduct,
} from '../controllers/products';
import validateProductBody from '../validators/validateProductBody';
import validateUpdateProductBody from '../validators/validateUpdateProductBody';
import protectedRoute from '../middlewares/protectedRoute';

const router = Router();

router.get('/', getAllProducts);
router.post('/', protectedRoute, validateProductBody, createProduct);
router.patch('/:id', protectedRoute, validateUpdateProductBody, updateProduct);
router.delete('/:id', protectedRoute, deleteProduct);

export default router;
